import { formatPostalCode } from '../validators';
import { normalizeAddress, normalizePostalCode } from './normalize';

export interface MailingAddress {
  street: string;
  number: string;
  postalCode: string;
  city: string;
}

export function parseAddress(value: string): MailingAddress {
  const match = /^([^,\r\n]+?) +(\d+[\p{L}]?(?:-\d+)?), *(\d{3} ?\d{2}) +([^,\r\n]+)$/u.exec(value.trim());
  if (!match || !match[1].trim() || !match[4].trim()) throw new RangeError('Expected street number, postal code city');
  return { street: match[1].trim(), number: match[2], postalCode: normalizePostalCode(match[3]), city: match[4].trim() };
}

export function formatAddress(address: MailingAddress): string {
  const { street, number, postalCode, city } = address;
  if ([street, number, city].some(value => !value.trim() || /[,\r\n]/.test(value)) || !/^\d+[\p{L}]?(?:-\d+)?$/u.test(number)) {
    throw new RangeError('Invalid address fields');
  }
  return street.trim() + ' ' + number + ', ' + formatPostalCode(postalCode) + ' ' + city.trim();
}

export function normalizeStreet(value: string): string {
  return normalizeAddress(value).replace(/^(?:λεωφ|λ) /u, 'λεωφοροσ ').replace(/^οδ /u, 'οδοσ ');
}

export function equalsAddress(a: MailingAddress, b: MailingAddress): boolean {
  return normalizePostalCode(a.postalCode) === normalizePostalCode(b.postalCode) &&
    normalizeStreet(a.street) === normalizeStreet(b.street) && normalizeAddress(a.city) === normalizeAddress(b.city) &&
    normalizeAddress(a.number) === normalizeAddress(b.number);
}

export interface Settlement {
  name: string;
  municipality: string;
  regionalUnit: string;
  region: string;
  island?: string;
  areaCodes?: readonly string[];
}

export function searchSettlements(query: Partial<Omit<Settlement, 'areaCodes'>> & { areaCode?: string }, records: readonly Settlement[]): Settlement[] {
  const fields = ['name', 'municipality', 'regionalUnit', 'region', 'island'] as const;
  if (!query.areaCode && !fields.some(field => query[field]?.trim())) return [];
  return records.filter(record => (query.areaCode === undefined || record.areaCodes?.includes(query.areaCode)) &&
    fields.every(field => query[field] === undefined || normalizeAddress(query[field]) === normalizeAddress(record[field] ?? '')));
}
