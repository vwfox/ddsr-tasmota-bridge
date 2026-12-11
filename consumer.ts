/** Consumer probe: finds a relay (zigbee.OnOff) at the broker by its channel and calls it through the SDK. */
import { DdsrClientImpl, FINGERPRINT_PROPERTY, fingerprint, propertiesOf, propertyOf, serviceProxy } from '@ddsr/client';
import { RestFlavorPlugin } from '@ddsr/flavor-rest';

interface OnOff { on(): Promise<unknown>; off(): Promise<unknown>; toggle(): Promise<unknown>; getState(): Promise<unknown> }
// sd1 of zigbee.OnOff; undefined accepts whatever the broker holds under the name
const ONOFF_SD1 = process.env.ONOFF_SD1;
const channel = process.argv[2] ?? '7';
const set = process.argv[3]; // optional: on | off

const client = DdsrClientImpl.create({
  brokerUrl: process.env.BROKER_URL ?? 'http://192.168.50.10:8887/ddsr/rest',
  flavorPlugins: [new RestFlavorPlugin()],
  consumerId: 'tasmota-probe',
});
const locator = await client.consumer.findOne('zigbee.OnOff', `(switch.channel=${channel})`, ONOFF_SD1);
if (!locator) { console.log(`no zigbee.OnOff with channel ${channel}`); await client.close(); process.exit(1); }
console.log(`found reference ${locator.reference.id}`);
console.log(`sd1 broker=${propertyOf(locator.reference, FINGERPRINT_PROPERTY)} local=${fingerprint(locator.serviceInterface)}`);
for (const [k, v] of propertiesOf(locator.reference)) if (!k.startsWith('ddsr.')) console.log(`  ${k} = ${JSON.stringify(v)}`);
const sw = serviceProxy<OnOff>(locator);
console.log(`getState() -> ${JSON.stringify(await sw.getState())}`);
if (set) console.log(`${set}() -> ${JSON.stringify(await (set === 'on' ? sw.on() : sw.off()))}`);
await client.close();
