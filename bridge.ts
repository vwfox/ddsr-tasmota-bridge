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
 * Hard-wired on purpose: the mapping below (topic, payload, answer key)
 * is exactly what a declarative binding model would later have to express.
 */

import { createServer } from 'node:http';
import mqtt from 'mqtt';
import { DdsrClientImpl, attachShutdownHooks, deserializeFromXmi, fingerprint, toArray } from '@ddsr/client';
import type { Registration } from '@ddsr/client';
import { restDispatcher } from '@ddsr/flavor-rest';
import type { RestFlavor, ServiceImplementation, ServiceInterface, ServiceProvider } from '@ddsr/model';

const env = (name: string, fallback: string) => process.env[name] ?? fallback;
const BROKER_URL = env('BROKER_URL', 'http://192.168.50.10:8887/ddsr/rest');
const MQTT_URL = env('MQTT_URL', 'mqtt://localhost:1883');
const DEVICE_TOPIC = env('DEVICE_TOPIC', 'tasmota_6643AC');
const DEVICE_ID = env('DEVICE_ID', '6643AC');
const DEVICE_MAC = env('DEVICE_MAC', '80:7d:3a:66:43:ac');
const RELAYS = Number(env('RELAYS', '8'));
const PORT = Number(env('PORT', '8895'));
const PUBLIC_HOST = env('PUBLIC_HOST', `http://192.168.50.10:${PORT}`);
const PROVIDER_NAME = env('PROVIDER_NAME', `tasmota-bridge-${DEVICE_ID}`);
const COMMAND_TIMEOUT_MS = Number(env('COMMAND_TIMEOUT_MS', '3000'));
const OFFLINE_GRACE_MS = Number(env('OFFLINE_GRACE_MS', '15000'));
// Browser consumers (ddsr-ui "Bedienen", the board) call the relays from another origin.
const CORS_ORIGIN = env('CORS_ORIGIN', '*');

const log = (m: string) => console.log(`${new Date().toISOString()} [tasmota-bridge] ${m}`);
const basePathOf = (n: number) => `/tasmota/${DEVICE_ID}/relay/${n}`;

// --- the document: contract + one implementation per relay ---------------
// The contract is zigbee.OnOff as the zigbee-runtime puts it into the catalog
// (derived from the OnOff capability of zigbee.ecore). It must stay identical
// to that entry - same operations, same getState type - or the fingerprints
// (sd1) differ and a consumer asking for zigbee.OnOff would not take these.
const CONTRACT = 'zigbee.OnOff';
const ZIGBEE_NS = 'urn:zigbee-model:core:1.0';

function document(n: number): string {
  const op = (i: number) => `/1/@operations.${i}`;
  const flavor = (i: number, name: string, method: string, path: string) => `
        <operationFlavors xsi:type="services:RestOperationFlavor" name="${CONTRACT}.${name}" operation="${op(i)}"
            method="${method}" path="${path}" returnCodes="200">
          <consumes>application/json</consumes>
          <produces>application/json</produces>
        </operationFlavors>`;
  const impl = (n: number) => `
    <implementations name="${PROVIDER_NAME}-relay${n}" version="1.0.0"
        implementationId="tasmota:${DEVICE_ID}:relay:${n}"
        description="Relay ${n} of Tasmota device ${DEVICE_TOPIC}, bridged from MQTT."
        serviceInterfaces="/1">
      <flavors xsi:type="services:RestFlavor" name="rest" kind="REST" host="${PUBLIC_HOST}" basePath="${basePathOf(n)}">${
        flavor(0, 'on', 'POST', '/on')}${
        flavor(1, 'off', 'POST', '/off')}${
        flavor(2, 'toggle', 'POST', '/toggle')}${
        flavor(3, 'getState', 'GET', '')}
      </flavors>
      <properties xsi:type="services:StringProperty" name="ddsr.provider.lang" value="typescript"/>
      <properties xsi:type="services:StringProperty" name="device.mac" value="${DEVICE_MAC}"/>
      <properties xsi:type="services:StringProperty" name="device.name" value="board-${DEVICE_ID}"/>
      <properties xsi:type="services:StringProperty" name="tasmota.topic" value="${DEVICE_TOPIC}"/>
      <properties xsi:type="services:IntProperty" name="switch.channel" value="${n}"/>
    </implementations>`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<xmi:XMI xmi:version="2.0" xmlns:xmi="http://www.omg.org/XMI"
    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xmlns:ecore="http://www.eclipse.org/emf/2002/Ecore"
    xmlns:services="http://eclipse.org/fennec/services/1.0">
  <services:ServiceProvider name="${PROVIDER_NAME}">${impl(n)}
  </services:ServiceProvider>
  <services:ServiceInterface name="${CONTRACT}" version="1.0.0" description="Switchable output (cluster genOnOff).">
    <operations name="on"/>
    <operations name="off"/>
    <operations name="toggle"/>
    <operations name="getState" description="Current OnOff state of the device.">
      <returnValue name="state" type="OnOff">
        <eType xsi:type="ecore:EClass" href="${ZIGBEE_NS}#//OnOff"/>
      </returnValue>
    </operations>
  </services:ServiceInterface>
</xmi:XMI>
`;
}

// The broker takes exactly one implementation per publish: one document
// per relay, each with its own copy of the (identical) contract.
type Unit = { provider: ServiceProvider; impl: ServiceImplementation; contract: ServiceInterface };
const units: Unit[] = Array.from({ length: RELAYS }, (_, i) => {
  const read = deserializeFromXmi(document(i + 1), `memory:/tasmota-bridge-relay${i + 1}.xmi`);
  const roots = Array.isArray(read) ? read : [read];
  const byClass = <T>(name: string) =>
    roots.find(r => (r as unknown as { eClass(): { getName(): string } }).eClass().getName() === name) as unknown as T;
  const provider = byClass<ServiceProvider>('ServiceProvider');
  return { provider, impl: toArray<ServiceImplementation>(provider.implementations)[0], contract: byClass<ServiceInterface>('ServiceInterface') };
});
const contract = units[0].contract;

// --- the command port: MQTT, one command in flight per device -------------
const client = mqtt.connect(MQTT_URL, { clientId: `ddsr-bridge-${DEVICE_ID}-${process.pid}`, reconnectPeriod: 2000 });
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
    client.publish(`cmnd/${DEVICE_TOPIC}/${key}`, payload);
  });
  const next = queue.then(run, run);
  queue = next.catch(() => undefined);
  return next;
}

let online = false;
client.on('connect', () => {
  log(`MQTT connected to ${MQTT_URL}`);
  client.subscribe([`stat/${DEVICE_TOPIC}/RESULT`, `tele/${DEVICE_TOPIC}/LWT`, `tele/${DEVICE_TOPIC}/STATE`]);
});
client.on('message', (topic, buffer) => {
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
const ddsr = DdsrClientImpl.create({
  brokerUrl: BROKER_URL,
  requestor: `${PROVIDER_NAME}-publisher`,
  originLabel: PROVIDER_NAME,
  consumerId: PROVIDER_NAME,
});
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
  log(`serving ${RELAYS} relays under ${PUBLIC_HOST}/tasmota/${DEVICE_ID}/relay/<n>`);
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
