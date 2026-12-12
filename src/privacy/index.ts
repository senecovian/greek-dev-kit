import { normalizeAFM, normalizeGreekPhone, normalizeIBAN, validateAMKA } from '../validators';

function masked(value: string, visible: number): string {
  return '*'.repeat(value.length - visible) + value.slice(-visible);
}

export function maskAFM(value: string): string {
  return masked(normalizeAFM(value), 3);
}

export function maskAMKA(value: string): string {
  if (!validateAMKA(value)) throw new RangeError('Invalid AMKA');
  return masked(value.trim(), 2);
}

export function maskIBAN(value: string): string {
  const iban = normalizeIBAN(value);
  return iban.slice(0, 2) + masked(iban.slice(2), 4);
}

export function maskPhone(value: string): string {
  return masked(normalizeGreekPhone(value), 3);
}

export function maskEmail(value: string): string {
  const match = /^[^@\s]+@([^@\s]+)$/.exec(value);
  if (!match) throw new RangeError('Expected an email address');
  return '***@' + match[1];
}

export function maskIdentityCard(value: string): string {
  const id = value.replace(/[ -]/g, '');
  if (!/^[\p{L}0-9]{6,20}$/u.test(id)) throw new RangeError('Expected an alphanumeric document number');
  return masked(id, 2);
}

const patterns = {
  email: /[^\s@,;]+@[^\s@,;]+/gu,
  iban: /(?<![\p{L}\d])GR(?:[ -]?\d){9}(?:[ -]?[A-Z0-9]){16}(?![\p{L}\d])/giu,
  phone: /(?<!\d)(?:(?:\+30|0030)[ -]?)?[2678](?:[ -]?\d){9}(?!\d)/g,
  amka: /(?<!\d)\d{11}(?!\d)/g,
  afm: /(?<!\d)(?:EL)?\d{9}(?!\d)/gi
};

export function detectSensitiveFields(value: string): string[] {
  return Object.entries(patterns).filter(([, pattern]) => value.search(pattern) >= 0).map(([field]) => field);
}

export function redactGreekIdentifiers(value: string): string {
  for (const [field, pattern] of Object.entries(patterns)) value = value.replace(pattern, '[' + field + ']');
  return value;
}
