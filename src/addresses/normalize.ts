import { normalizeGreek } from '../text';
import { validatePostalCode } from '../validators';

export function normalizeAddress(value: string): string {
  return normalizeGreek(value).replace(/[,.;:]+/gu, ' ').replace(/\s+/gu, ' ').trim();
}

export function normalizePostalCode(value: string): string {
  if (!validatePostalCode(value)) throw new RangeError('Invalid postal code');
  return value.trim().replace(' ', '');
}
