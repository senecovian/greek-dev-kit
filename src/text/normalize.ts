import { removeAccents } from './remove-accents';

export function normalizeGreek(value: string): string {
  return removeAccents(value).toLocaleLowerCase('el').replace(/ς/g, 'σ').trim().replace(/\s+/gu, ' ');
}

export function containsGreek(value: string): boolean {
  return /\p{Script=Greek}/u.test(value);
}

export function isGreek(value: string): boolean {
  return containsGreek(value) && [...value.normalize('NFC')].every(c => !/\p{L}/u.test(c) || /\p{Script=Greek}/u.test(c));
}
