/**
 * The document the bridge announces for one relay: the contract zigbee.OnOff and one
 * implementation of it. Kept apart from bridge.ts, which connects on import, so that it can be
 * tested.
 */

// The contract is zigbee.OnOff as the zigbee-runtime puts it into the catalog
// (derived from the OnOff capability of zigbee.ecore). It must stay identical
// to that entry - same operations, same getState type - or the fingerprints
// (sd1) differ and a consumer asking for zigbee.OnOff would not take these.
export const CONTRACT = 'zigbee.OnOff';
const ZIGBEE_NS = 'urn:zigbee-model:core:1.0';

export interface DocumentOptions {
  provider: string;
  deviceId: string;
  deviceTopic: string;
  deviceMac: string;
  /** Where callers reach the bridge: its own address, or the portal's gateway. */
  publicHost: string;
  /** Behind the portal's gateway: callers need a token of this issuer, for this audience. */
  issuer?: string;
  audience?: string;
}

export const basePathOf = (deviceId: string, n: number) => `/tasmota/${deviceId}/relay/${n}`;

const xml = (v: string) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export function document(o: DocumentOptions, n: number): string {
  const op = (i: number) => `/1/@operations.${i}`;
  const flavor = (i: number, name: string, method: string, path: string) => `
        <operationFlavors xsi:type="services:RestOperationFlavor" name="${CONTRACT}.${name}" operation="${op(i)}"
            method="${method}" path="${path}" returnCodes="200">
          <consumes>application/json</consumes>
          <produces>application/json</produces>
        </operationFlavors>`;
  const scheme = o.issuer ? `
        <securitySchemes xsi:type="services:BearerTokenScheme" name="portal" issuer="${xml(o.issuer)}">${
          o.audience ? `
          <audiences>${xml(o.audience)}</audiences>` : ''}
        </securitySchemes>` : '';
  const impl = (n: number) => `
    <implementations name="${xml(o.provider)}-relay${n}" version="1.0.0"
        implementationId="tasmota:${o.deviceId}:relay:${n}"
        description="Relay ${n} of Tasmota device ${xml(o.deviceTopic)}, bridged from MQTT."
        serviceInterfaces="/1">
      <flavors xsi:type="services:RestFlavor" name="rest" kind="REST" host="${xml(o.publicHost)}" basePath="${basePathOf(o.deviceId, n)}">${scheme}${
        flavor(0, 'on', 'POST', '/on')}${
        flavor(1, 'off', 'POST', '/off')}${
        flavor(2, 'toggle', 'POST', '/toggle')}${
        flavor(3, 'getState', 'GET', '')}
      </flavors>
      <properties xsi:type="services:StringProperty" name="ddsr.provider.lang" value="typescript"/>
      <properties xsi:type="services:StringProperty" name="device.mac" value="${xml(o.deviceMac)}"/>
      <properties xsi:type="services:StringProperty" name="device.name" value="board-${o.deviceId}"/>
      <properties xsi:type="services:StringProperty" name="tasmota.topic" value="${xml(o.deviceTopic)}"/>
      <properties xsi:type="services:IntProperty" name="switch.channel" value="${n}"/>
    </implementations>`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<xmi:XMI xmi:version="2.0" xmlns:xmi="http://www.omg.org/XMI"
    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xmlns:ecore="http://www.eclipse.org/emf/2002/Ecore"
    xmlns:services="http://eclipse.org/fennec/services/1.0">
  <services:ServiceProvider name="${xml(o.provider)}">${impl(n)}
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
