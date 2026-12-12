import { normalizePostalCode } from './normalize';
import type { AddressProvider } from './types';

export function getPostalCodesByCity(city: string, provider: AddressProvider): string[] {
  return [...new Set(provider.byCity(city).map(record => normalizePostalCode(record.postalCode)))].sort();
}

export function getCitiesByPostalCode(postalCode: string, provider: AddressProvider): string[] {
  return [...new Set(provider.byPostalCode(postalCode).map(record => record.city))].sort((a, b) => a.localeCompare(b, 'el'));
}
