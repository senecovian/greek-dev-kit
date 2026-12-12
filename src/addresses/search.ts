import { normalizeAddress, normalizePostalCode } from './normalize';
import { toGreeklish } from '../text';
import type { AddressProvider, AddressRecord, AddressQueryOptions } from './types';

function keys(value: string): string[] {
  return [...new Set([value, toGreeklish(value), toGreeklish(value, 'informal')].map(normalizeAddress).filter(Boolean))];
}

function near(a: string, b: string): boolean {
  if (a.length < 4 || Math.abs(a.length - b.length) > 1 || /\d/.test(a + b)) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  if (a.length === b.length) return a.slice(i + 1) === b.slice(i + 1);
  return a.length > b.length ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1);
}

function termScore(term: string, token: string, fuzzy = false): number {
  if (term === token) return 3;
  if (term.startsWith(token)) return 2;
  if (term.includes(token)) return 1;
  return fuzzy && term.split(' ').some(word => near(token, word)) ? 0.5 : 0;
}

interface Entry {
  record: AddressRecord;
  terms: string[];
}

function append<T>(index: Map<string, T[]>, key: string, record: T): void {
  const group = index.get(key);
  if (group) group.push(record);
  else index.set(key, [record]);
}

export class InMemoryAddressProvider implements AddressProvider {
  readonly #postal = new Map<string, Entry[]>();
  readonly #cities = new Map<string, AddressRecord[]>();
  readonly #entries: Entry[] = [];

  constructor(records: Iterable<AddressRecord>) {
    for (const input of records) {
      if (!input.city.trim()) throw new RangeError('City is required');
      const record = Object.freeze({ ...input, postalCode: normalizePostalCode(input.postalCode), city: input.city.trim(), aliases: input.aliases ? Object.freeze([...input.aliases]) : undefined });
      for (const key of keys(record.city)) append(this.#cities, key, record);
      const parts = [record.city, record.street ?? '', record.region ?? '', record.postalCode, ...(record.aliases ?? [])];
      const terms = [...new Set(parts.flatMap(keys))];
      const entry = { record, terms };
      append(this.#postal, record.postalCode, entry);
      this.#entries.push(entry);
    }
  }

  search(query: string, options: AddressQueryOptions = {}): readonly AddressRecord[] {
    const limit = options.limit ?? 20;
    if (!Number.isSafeInteger(limit) || limit < 0) throw new RangeError('Invalid result limit');
    const spaced = query.replace(/[\s,.;:]+/gu, ' ').trim();
    if (!spaced || limit === 0) return [];
    const compact = spaced.replace(/(^| )(\d{3}) (\d{2})(?= |$)/g, '$1$2$3');
    const words = compact.split(' ');
    const code = words.find(word => /^\d{5}$/.test(word));
    const entries = code ? this.#postal.get(code) ?? [] : this.#entries;
    const tokens = words.filter(word => word !== code).map(keys);
    if (tokens.some(group => !group.length)) return [];
    if (!tokens.length) return entries.slice(0, limit).map(entry => entry.record);
    const matches: { record: AddressRecord; score: number }[] = [];
    for (const { record, terms } of entries) {
      let score = 0;
      for (const variants of tokens) {
        let best = 0;
        for (const token of variants) {
          for (const term of terms) best = Math.max(best, termScore(term, token, options.fuzzy));
        }
        if (!best) { score = -1; break; }
        score += best;
      }
      if (score >= 0) matches.push({ record, score });
    }
    return matches.sort((a, b) => b.score - a.score).slice(0, limit).map(match => match.record);
  }

  byPostalCode(postalCode: string): readonly AddressRecord[] {
    return this.#postal.get(normalizePostalCode(postalCode))?.map(entry => entry.record) ?? [];
  }

  byCity(city: string): readonly AddressRecord[] {
    return [...new Set(keys(city).flatMap(key => this.#cities.get(key) ?? []))];
  }
}

export function searchPostalCode(query: string, provider: AddressProvider, options?: AddressQueryOptions): readonly AddressRecord[] {
  return provider.search(query, options);
}
