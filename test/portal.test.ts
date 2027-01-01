import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Bearer, bearerFetch, portalFromEnv } from '../portal.ts';
import { document } from '../document.ts';

const access = { tokenUri: 'http://portal/token', clientId: 'app-tasmota', secret: 'geheim', issuer: 'http://portal/realm', audience: 'tasmota' };

test('without DDSR_TOKEN_URI there is no portal access', () => {
  assert.equal(portalFromEnv({}), undefined);
});

test('the portal access reads its secret from the file', () => {
  const dir = mkdtempSync(join(tmpdir(), 'portal-'));
  writeFileSync(join(dir, 'secret'), 'geheim\n');
  assert.deepEqual(portalFromEnv({
    DDSR_TOKEN_URI: 'http://portal/token', DDSR_CLIENT_ID: 'app-tasmota', DDSR_SECRET_FILE: join(dir, 'secret'),
    DDSR_ISSUER: 'http://portal/realm', DDSR_AUDIENCE: 'tasmota',
  }), access);
  assert.throws(() => portalFromEnv({ DDSR_TOKEN_URI: 'http://portal/token', DDSR_CLIENT_ID: 'x', DDSR_SECRET_FILE: join(dir, 'none') }), /no secret/);
  assert.throws(() => portalFromEnv({ DDSR_TOKEN_URI: 'http://portal/token', DDSR_SECRET: 's' }), /DDSR_CLIENT_ID/);
});

test('the broker calls carry a token; a 401 fetches a new one and tries once more', async () => {
  const calls: { url: string; auth: string | null; requestor: string | null }[] = [];
  let tokens = 0;
  let refuse = 1;
  const fake = (async (input: string, init: RequestInit = {}) => {
    const headers = new Headers(init.headers);
    calls.push({ url: String(input), auth: headers.get('authorization'), requestor: headers.get('x-ddsr-requestor') });
    if (input === access.tokenUri) {
      assert.equal(headers.get('authorization'), `Basic ${Buffer.from('app-tasmota:geheim').toString('base64')}`);
      assert.equal(init.body, 'grant_type=client_credentials&scope=ddsr-broker');
      tokens++;
      return Response.json({ access_token: `t${tokens}`, expires_in: 300 });
    }
    if (refuse-- > 0) return new Response('expired', { status: 401 });
    return new Response('ok');
  }) as typeof fetch;
  const f = bearerFetch(new Bearer(access, fake), fake);
  // headers as a Headers object, the way a library passes them, are kept
  const r = await f('http://broker/implementations', { method: 'POST', body: '<x/>', headers: new Headers({ 'X-DDSR-Requestor': 'app-tasmota' }) });
  assert.equal(r.status, 200);
  const broker = calls.filter((c) => c.url.startsWith('http://broker/'));
  assert.deepEqual(broker.map((c) => c.auth), ['Bearer t1', 'Bearer t2']);
  assert.ok(broker.every((c) => c.requestor === 'app-tasmota'));
  assert.equal(tokens, 2);
});

test('without an access nothing is added', async () => {
  let auth: string | null = 'unset';
  const fake = (async (_: string, init: RequestInit = {}) => { auth = new Headers(init.headers).get('authorization'); return new Response('ok'); }) as typeof fetch;
  await bearerFetch(new Bearer(undefined, fake), fake)('http://broker/catalog', { method: 'POST' });
  assert.equal(auth, null);
});

test('behind the gateway the relay names the portal scheme and the gateway as host', () => {
  const xml = document({ provider: 'app-tasmota', deviceId: '6643AC', deviceTopic: 'tasmota_6643AC', deviceMac: '80:7d:3a:66:43:ac',
    publicHost: 'http://portal/api/tasmota/api', issuer: access.issuer, audience: access.audience }, 3);
  assert.match(xml, /<services:ServiceProvider name="app-tasmota">/);
  assert.match(xml, /implementationId="tasmota:6643AC:relay:3"/);
  assert.match(xml, /host="http:\/\/portal\/api\/tasmota\/api" basePath="\/tasmota\/6643AC\/relay\/3"/);
  assert.match(xml, /BearerTokenScheme" name="portal" issuer="http:\/\/portal\/realm"/);
  assert.match(xml, /<audiences>tasmota<\/audiences>/);
});

test('without the portal the document is as before: no scheme', () => {
  const xml = document({ provider: 'tasmota-bridge-6643AC', deviceId: '6643AC', deviceTopic: 'tasmota_6643AC', deviceMac: 'm',
    publicHost: 'http://192.168.50.10:8895' }, 1);
  assert.doesNotMatch(xml, /securitySchemes/);
  assert.match(xml, /name="tasmota-bridge-6643AC-relay1"/);
});

test('the session is named by the subject of the token, not by the client id', async () => {
  const jwt = (claims: object) => `h.${Buffer.from(JSON.stringify(claims)).toString('base64url')}.s`;
  const tokenOf = (value: string) => (async () => new Response(JSON.stringify({ access_token: value, expires_in: 300 }))) as typeof fetch;
  assert.equal(await new Bearer(access, tokenOf(jwt({ sub: '1ba747d2-f431', azp: 'app-tasmota' }))).subject(), '1ba747d2-f431');
  assert.equal(await new Bearer(access, tokenOf(jwt({ azp: 'app-tasmota' }))).subject(), undefined);
  assert.equal(await new Bearer(access, tokenOf('opaque')).subject(), undefined);
  assert.equal(await new Bearer(undefined).subject(), undefined);
});
