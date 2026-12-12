import { normalizeAFM, validateGEMI } from '../validators';
import { readLimited } from '../http';
import { object, parseXml, textValue } from '../mydata/serializer';

export interface RegistryOptions {
  fetch?: typeof globalThis.fetch;
  signal?: AbortSignal;
}

async function request(url: string, init: RequestInit, options: RegistryOptions): Promise<string> {
  const timeout = AbortSignal.timeout(30000);
  const signal = options.signal ? AbortSignal.any([options.signal, timeout]) : timeout;
  const response = await (options.fetch ?? globalThis.fetch)(url, { ...init, signal, redirect: 'error', cache: 'no-store' });
  if (!response.ok) {
    await response.body?.cancel();
    throw new Error('Registry request failed with HTTP ' + response.status);
  }
  return readLimited(response, 4 * 1024 * 1024, reason => new Error(reason === 'missing' ? 'Empty registry response' : 'Registry response too large'));
}

export async function lookupGEMI(value: string, apiKey: string, options: RegistryOptions = {}) {
  if (!validateGEMI(value)) throw new RangeError('Expected a twelve-digit GEMI number');
  if (!apiKey.trim() || /[\r\n]/.test(apiKey)) throw new TypeError('Expected a GEMI API key');
  const id = value.trim();
  const json = await request('https://opendata-api.businessportal.gr/api/opendata/v1/companies/' + id,
    { headers: { api_key: apiKey, Accept: 'application/json' } }, options);
  let result: unknown;
  try {
    result = JSON.parse(json);
  } catch {
    throw new Error('Invalid GEMI JSON response');
  }
  if (!result || typeof result !== 'object' || !('arGemi' in result) || result.arGemi !== Number(id) ||
      !('coNameEl' in result) || typeof result.coNameEl !== 'string' || !result.coNameEl.trim()) {
    throw new Error('Invalid GEMI company response');
  }
  return { arGemi: id, coNameEl: result.coNameEl };
}

export async function verifyGreekVAT(value: string, options: RegistryOptions = {}) {
  const afm = normalizeAFM(value);
  const body = '<s:Envelope xmlns:s="http://schemas.xmlsoap.org/soap/envelope/"><s:Body>' +
    '<checkVat xmlns="urn:ec.europa.eu:taxud:vies:services:checkVat:types"><countryCode>EL</countryCode>' +
    '<vatNumber>' + afm + '</vatNumber></checkVat></s:Body></s:Envelope>';
  const xml = await request('https://ec.europa.eu/taxation_customs/vies/services/checkVatService', {
    method: 'POST', headers: { 'Content-Type': 'text/xml; charset=utf-8', SOAPAction: '""' }, body
  }, options);
  const envelope = object(parseXml(xml).Envelope);
  const response = object(object(envelope.Body).checkVatResponse);
  const valid = textValue(response.valid);
  const requestDate = textValue(response.requestDate);
  if (response.countryCode !== 'EL' || response.vatNumber !== afm || !requestDate ||
      !valid || !['true', 'false', '1', '0'].includes(valid)) throw new Error('Invalid VIES response');
  return { valid: valid === 'true' || valid === '1', requestDate };
}
