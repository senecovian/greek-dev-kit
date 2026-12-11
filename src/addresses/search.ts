import { normalizeAddress, normalizePostalCode } from './normalize';
import { toGreeklish } from '../text';
import type { AddressProvider, AddressRecord, AddressQueryOptions } from './types';

function keys(value: string): string[] {
  const normalized = normalizeAddress(value);
  return [...new Set([normalized, toGreeklish(normalized), toGreeklish(normalized, 'informal')])];
}

function append(index: Map<string, AddressRecord[]>, key: string, record: AddressRecord): void {
  const group = index.get(key);
  if (group) {
    if (!group.includes(record)) group.push(record);
  } else index.set(key, [record]);
}

export class InMemoryAddressProvider implements AddressProvider {
  readonly #postal = new Map<string, AddressRecord[]>();
  readonly #cities = new Map<string, AddressRecord[]>();
  readonly #entries: { record: AddressRecord; terms: string[] }[] = [];

  constructor(records: Iterable<AddressRecord>) {
    for (const input of records) {
      if (!input.city.trim()) throw new RangeError('City is required');
      const record = Object.freeze({ ...input, postalCode: normalizePostalCode(input.postalCode), city: input.city.trim(), aliases: input.aliases ? Object.freeze([...input.aliases]) : undefined });
      append(this.#postal, record.postalCode, record);
      for (const key of keys(record.city)) append(this.#cities, key, record);
      const parts = [record.city, record.street ?? '', record.region ?? '', record.postalCode, ...(record.aliases ?? [])];
      const terms = [...new Set(parts.flatMap(keys).filter(Boolean))];
      this.#entries.push({ record, terms });
    }
  }

  search(query: string, options: AddressQueryOptions = {}): readonly AddressRecord[] {
    const limit = options.limit ?? 20;
    if (!Number.isSafeInteger(limit) || limit < 0) throw new RangeError('Invalid result limit');
    const normalized = normalizeAddress(query);
    if (!normalized || limit === 0) return [];
    const tokens = normalized.split(' ').map(keys);
    const matches: { record: AddressRecord; score: number }[] = [];
    for (const { record, terms } of this.#entries) {
      let score = 0;
      for (const variants of tokens) {
        const best = Math.max(0, ...variants.flatMap(token => terms.map(term => term === token ? 3 : term.startsWith(token) ? 2 : term.includes(token) ? 1 : 0)));
        if (!best) { score = -1; break; }
        score += best;
      }
      if (score >= 0) matches.push({ record, score });
    }
    return matches.sort((a, b) => b.score - a.score).slice(0, limit).map(match => match.record);
  }

  byPostalCode(postalCode: string): readonly AddressRecord[] {
    return [...(this.#postal.get(normalizePostalCode(postalCode)) ?? [])];
  }

  byCity(city: string): readonly AddressRecord[] {
    return [...new Set(keys(city).flatMap(key => this.#cities.get(key) ?? []))];
  }
}

export function searchPostalCode(query: string, provider: AddressProvider, options?: AddressQueryOptions): readonly AddressRecord[] {
  return provider.search(query, options);
}
