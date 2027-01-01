/**
 * Prototype: Tasmota (MQTT) <-> DDSR bridge.
 *
 * Serves the `zigbee.OnOff` contract once per relay over REST - the same
 * contract, paths and answers as the zigbee-runtime, so a consumer switches a
 * Tasmota relay exactly like a Zigbee bulb. Announces each relay as a
 * ServiceImplementation at the DDSR broker and turns every call into a
 * Tasmota command:
 *
 *   POST <base>/on      on()        -> cmnd/<topic>/POWER<n>  ON        -> {"ok":true,...}
 *   POST <base>/off     off()       -> cmnd/<topic>/POWER<n>  OFF       -> {"ok":true,...}
 *   POST <base>/toggle  toggle()    -> cmnd/<topic>/POWER<n>  TOGGLE    -> {"ok":true,...}
 *   GET  <base>         getState()  -> cmnd/<topic>/POWER<n>  "" (query) -> {..., "state":{"state":true}}
 *
 * and answers with the state Tasmota reports back on stat/<topic>/RESULT
 * ({"POWER<n>":"ON"}). Tasmota has no correlation id, so commands to one
 * device are serialised and the first RESULT carrying the matching key
 * after sending counts as the answer.
 *
 * Lifecycle: listen first, announce second; tele/<topic>/LWT Offline
 * withdraws (after a grace period), Online announces again; SIGTERM
 * withdraws before the endpoint stops (FR-P3).
 *
 * Environment: BROKER_URL, MQTT_URL (and MQTT_TOPIC_PREFIX, MQTT_CA_FILE, MQTT_CERT_FILE, MQTT_KEY_FILE,
 * MQTT_USERNAME, MQTT_PASSWORD_FILE for prefix and sign-in at the broker, mqtt-access.ts), DEVICE_TOPIC, DEVICE_ID, DEVICE_MAC, RELAYS, PORT,
 * PUBLIC_HOST (where callers reach the relays; in the portal its gateway), PROVIDER_NAME,
 * COMMAND_TIMEOUT_MS, OFFLINE_GRACE_MS, CORS_ORIGIN; in the portal also DDSR_TOKEN_URI,
 * DDSR_CLIENT_ID, DDSR_SECRET_FILE, DDSR_ISSUER, DDSR_AUDIENCE (portal.ts). An empty value
 * counts as unset.
 *
 * Hard-wired on purpose: the mapping below (topic, payload, answer key)
 * is exactly what a declarative binding model would later have to express.
 */

import { createServer } from 'node:http';
import { hostname } from 'node:os';
import mqtt from 'mqtt';
import { DdsrClientImpl, attachShutdownHooks, deserializeFromXmi, fingerprint, toArray } from '@ddsr/client';
import type { Registration } from '@ddsr/client';
import { restDispatcher } from '@ddsr/flavor-rest';
import type { RestFlavor, ServiceImplementation, ServiceInterface, ServiceProvider } from '@ddsr/model';
import { CONTRACT, document as relayDocument } from './document.ts';
import { Bearer, bearerFetch, portalFromEnv } from './portal.ts';
import { describe, incoming, mqttAccessFromEnv, outgoing } from './mqtt-access.ts';

// an empty value counts as none: the portal hands over a setting left empty as ""
const env = (name: string, fallback: string) => process.env[name] || fallback;
// In the portal: the token of the application's own client for the broker (portal.ts)
const access = portalFromEnv();
const BROKER_URL = env('BROKER_URL', 'http://192.168.50.10:8887/ddsr/rest');
const DEVICE_TOPIC = env('DEVICE_TOPIC', 'tasmota_6643AC');
const DEVICE_ID = env('DEVICE_ID', '6643AC');
const DEVICE_MAC = env('DEVICE_MAC', '80:7d:3a:66:43:ac');
const RELAYS = Number(env('RELAYS', '8'));
const PORT = Number(env('PORT', '8895'));
const PUBLIC_HOST = env('PUBLIC_HOST', `http://192.168.50.10:${PORT}`);
// at a broker with sign-in the provider is the client the token names
const PROVIDER_NAME = env('PROVIDER_NAME', access?.clientId ?? `tasmota-bridge-${DEVICE_ID}`);
const COMMAND_TIMEOUT_MS = Number(env('COMMAND_TIMEOUT_MS', '3000'));
const OFFLINE_GRACE_MS = Number(env('OFFLINE_GRACE_MS', '15000'));
// Browser consumers (ddsr-ui "Bedienen", the board) call the relays from another origin.
const CORS_ORIGIN = env('CORS_ORIGIN', '*');

const log = (m: string) => console.log(`${new Date().toISOString()} [tasmota-bridge] ${m}`);

// --- the document: contract + one implementation per relay ---------------
// The broker takes exactly one implementation per publish: one document
// per relay, each with its own copy of the (identical) contract.
type Unit = { provider: ServiceProvider; impl: ServiceImplementation; contract: ServiceInterface };
const documentOptions = {
  provider: PROVIDER_NAME, deviceId: DEVICE_ID, deviceTopic: DEVICE_TOPIC, deviceMac: DEVICE_MAC, publicHost: PUBLIC_HOST,
  issuer: access?.issuer, audience: access?.audience,
};
const units: Unit[] = Array.from({ length: RELAYS }, (_, i) => {
  const read = deserializeFromXmi(relayDocument(documentOptions, i + 1), `memory:/tasmota-bridge-relay${i + 1}.xmi`);
  const roots = Array.isArray(read) ? read : [read];
  const byClass = <T>(name: string) =>
    roots.find(r => (r as unknown as { eClass(): { getName(): string } }).eClass().getName() === name) as unknown as T;
  const provider = byClass<ServiceProvider>('ServiceProvider');
  return { provider, impl: toArray<ServiceImplementation>(provider.implementations)[0], contract: byClass<ServiceInterface>('ServiceInterface') };
});
const contract = units[0].contract;

// --- the command port: MQTT, one command in flight per device -------------
// the code below uses Tasmota's own topics (cmnd/, stat/, tele/); the prefix is only on the broker
const mqttAccess = mqttAccessFromEnv(process.env, { url: 'mqtt://localhost:1883', clientId: `ddsr-bridge-${DEVICE_ID}-${hostname()}-${process.pid}` });
const client = mqtt.connect(mqttAccess.url, { ...mqttAccess.options, reconnectPeriod: 2000 });
type Waiter = { key: string; resolve: (v: boolean) => void };
let waiter: Waiter | undefined;
let queue: Promise<unknown> = Promise.resolve();
const lastKnown = new Map<number, boolean>();

const powerKey = (n: number) => `POWER${n}`;

function command(n: number, payload: string): Promise<boolean> {
  const run = () => new Promise<boolean>((resolve, reject) => {
    const key = powerKey(n);
    const timer = setTimeout(() => {
      waiter = undefined;
      reject(new Error(`no answer from ${DEVICE_TOPIC} for ${key} within ${COMMAND_TIMEOUT_MS} ms`));
    }, COMMAND_TIMEOUT_MS);
    waiter = { key, resolve: (v) => { clearTimeout(timer); waiter = undefined; resolve(v); } };
    client.publish(outgoing(mqttAccess.prefix, `cmnd/${DEVICE_TOPIC}/${key}`), payload);
  });
  const next = queue.then(run, run);
  queue = next.catch(() => undefined);
  return next;
}

let online = false;
client.on('connect', () => {
  log(`MQTT connected to ${describe(mqttAccess)}`);
  client.subscribe([`stat/${DEVICE_TOPIC}/RESULT`, `tele/${DEVICE_TOPIC}/LWT`, `tele/${DEVICE_TOPIC}/STATE`].map((t) => outgoing(mqttAccess.prefix, t)));
});
client.on('message', (brokerTopic, buffer) => {
  const topic = incoming(mqttAccess.prefix, brokerTopic);
  if (topic === undefined) return;
  const text = buffer.toString();
  if (topic.endsWith('/LWT')) {
    deviceAvailability(text.trim() === 'Online');
    return;
  }
  let json: Record<string, unknown>;
  try { json = JSON.parse(text); } catch { return; }
  for (let n = 1; n <= RELAYS; n++) {
    const v = json[powerKey(n)];
    if (v === 'ON' || v === 'OFF') lastKnown.set(n, v === 'ON');
  }
  if (topic.endsWith('/RESULT') && waiter && (json[waiter.key] === 'ON' || json[waiter.key] === 'OFF')) {
    waiter.resolve(json[waiter.key] === 'ON');
  }
});

// --- the service object per relay: named after the contract's operations --
// Answers in the zigbee-runtime's shapes: getState is the device record of
// GET /devices/<ieee> (model, capabilities, operations, state), an operation
// answers {"ok":true} - plus the state Tasmota reported back.
const record = (on: boolean) => ({
  model: 'TasmotaRelay',
  capabilities: ['OnOff'],
  operations: ['on', 'off', 'toggle'],
  state: { state: on },
});
const done = (on: boolean) => JSON.stringify({ ok: true, state: { state: on } });

const relay = (n: number) => ({
  on: () => command(n, 'ON').then(done),
  off: () => command(n, 'OFF').then(done),
  toggle: () => command(n, 'TOGGLE').then(done),
  getState: () => command(n, '').then(on => JSON.stringify(record(on))),
});

const dispatchers = units.map(({ impl }, i) => {
  const flavor = toArray<RestFlavor>(impl.flavors)[0];
  return restDispatcher(flavor, relay(i + 1), { log: (m) => log(`rest: ${m}`) });
});

const server = createServer((request, response) => {
  response.setHeader('Access-Control-Allow-Origin', CORS_ORIGIN);
  if (CORS_ORIGIN !== '*') response.setHeader('Vary', 'Origin');
  if (request.method === 'OPTIONS') {
    // CORS preflight (PUT/POST, or GET with custom headers)
    response.writeHead(204, {
      'Access-Control-Allow-Methods': 'GET, PUT, POST, OPTIONS',
      'Access-Control-Allow-Headers': request.headers['access-control-request-headers'] ?? 'Content-Type',
      'Access-Control-Max-Age': '600',
    }).end();
    return;
  }
  const chunks: Buffer[] = [];
  request.on('data', c => chunks.push(c as Buffer));
  request.on('end', async () => {
    const dispatchRequest = {
      method: request.method ?? 'GET',
      url: request.url ?? '/',
      headers: request.headers,
      body: chunks.length ? Buffer.concat(chunks).toString('utf8') : undefined,
    };
    try {
      for (const dispatch of dispatchers) {
        const answer = await dispatch(dispatchRequest);
        if (answer) {
          response.writeHead(answer.status, { 'Content-Type': answer.contentType });
          response.end(answer.body ?? '');
          log(`${dispatchRequest.method} ${dispatchRequest.url} -> ${answer.status} ${answer.body ?? ''}`);
          return;
        }
      }
      response.writeHead(404, { 'Content-Type': 'text/plain' }).end('not found');
    } catch (error) {
      log(`${dispatchRequest.method} ${dispatchRequest.url} failed: ${String(error)}`);
      response.writeHead(504, { 'Content-Type': 'text/plain' }).end(String(error));
    }
  });
});

// --- DDSR lifecycle ------------------------------------------------------
const bearer = new Bearer(access);
const ddsr = DdsrClientImpl.create({
  brokerUrl: BROKER_URL,
  requestor: access ? PROVIDER_NAME : `${PROVIDER_NAME}-publisher`,
  originLabel: PROVIDER_NAME,
  // on a broker with sign-in a session is named by the subject of its owner's token
  consumerId: (await bearer.subject()) ?? PROVIDER_NAME,
  // the token goes on the broker's calls (and its event stream) only
  fetchFn: bearerFetch(bearer),
});
if (access) log(`registering as client ${access.clientId} at ${BROKER_URL}`);
let registrations: Registration[] = [];
let offlineTimer: NodeJS.Timeout | undefined;
let transition: Promise<void> = Promise.resolve();

async function announce(): Promise<void> {
  if (registrations.length) return;
  for (const { provider, impl } of units) {
    registrations.push(await ddsr.provider.publish(provider, impl));
  }
  log(`announced ${registrations.length} ${CONTRACT} implementations`);
}

async function withdraw(): Promise<void> {
  const current = registrations;
  registrations = [];
  for (const r of current) await r.withdraw();
  if (current.length) log(`withdrew ${current.length} ${CONTRACT} implementations`);
}

function deviceAvailability(isOnline: boolean): void {
  if (isOnline === online) return;
  online = isOnline;
  log(`device ${DEVICE_TOPIC} is ${isOnline ? 'online' : 'offline'}`);
  clearTimeout(offlineTimer);
  if (isOnline) {
    transition = transition.then(announce).catch(e => log(`announce failed: ${String(e)}`));
  } else {
    offlineTimer = setTimeout(() => {
      transition = transition.then(withdraw).catch(e => log(`withdraw failed: ${String(e)}`));
    }, OFFLINE_GRACE_MS);
  }
}

async function main(): Promise<void> {
  await new Promise<void>(resolve => server.listen(PORT, resolve));
  log(`serving ${RELAYS} relays under ${PUBLIC_HOST}/tasmota/${DEVICE_ID}/relay/<n> on port ${PORT}`);
  log(`${CONTRACT} sd1: ${fingerprint(contract)}`);
  await ddsr.catalog.ensureEntry(contract);
  attachShutdownHooks(ddsr, {
    afterClose: async () => {
      log('withdrawn — stopping endpoint and MQTT');
      client.end();
      await new Promise<void>(resolve => server.close(() => resolve()));
    },
    log,
  });
  // Announcing waits for the retained LWT: a device that is not there is
  // not offered.
}

main().catch(error => {
  log(`startup failed: ${String(error)}`);
  process.exit(1);
});
