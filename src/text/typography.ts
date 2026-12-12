import { toGreeklish } from './greeklish';

function greekWords(value: string, transform: (word: string) => string): string {
  return value.replace(/(?:\p{Script=Greek}\p{M}*)+/gu, word => transform(word.normalize('NFC')));
}

export function toGreekUpperCase(value: string): string {
  return greekWords(value, word => word.toLocaleUpperCase('el'));
}

export function toGreekLowerCase(value: string): string {
  return greekWords(value, word => word.toLocaleLowerCase('el'));
}

export function toGreekTitleCase(value: string): string {
  return greekWords(value, word => word.toLocaleLowerCase('el').replace(/^\p{L}/u, letter => letter.toUpperCase()));
}

export type GreekCollation = Pick<Intl.CollatorOptions, 'sensitivity' | 'numeric' | 'ignorePunctuation'>;

export function compareGreek(a: string, b: string, options?: GreekCollation): number {
  return a.localeCompare(b, 'el', options);
}

export function sortGreek(values: Iterable<string>, options?: GreekCollation): string[] {
  return Array.from(values).sort(new Intl.Collator('el', options).compare);
}

export function equalsGreek(a: string, b: string, options: GreekCollation = {}): boolean {
  return compareGreek(a, b, { sensitivity: 'base', ...options }) === 0;
}

export function slugifyGreek(value: string): string {
  return toGreeklish(value).normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function sanitizeGreekText(value: string): string {
  return value.normalize('NFC').replace(/[\u200b\ufeff]/g, '').replace(/[‘’]/g, "'").replace(/[“”]/g, '"')
    .replace(/\s+/gu, ' ').trim();
}

export function detectMixedAlphabet(value: string): string[] {
  return (value.match(/[\p{L}\p{M}\d]+/gu) ?? []).filter(word => /\p{Script=Greek}/u.test(word) && /\p{Script=Latin}/u.test(word));
}

export function getGreekInitials(name: string): string {
  return (name.match(/\p{L}[\p{L}\p{M}]*/gu) ?? []).map(word => toGreekUpperCase(word.normalize('NFC').charAt(0))).join('');
}

export type GreekGender = 'masculine' | 'feminine' | 'neuter';

export function formatGreekOrdinal(value: number, gender: GreekGender = 'masculine'): string {
  if (!Number.isSafeInteger(value) || value < 1) throw new RangeError('Expected a positive integer');
  if (!['masculine', 'feminine', 'neuter'].includes(gender)) throw new RangeError('Invalid gender');
  return value + { masculine: 'ος', feminine: 'η', neuter: 'ο' }[gender];
}

const latin = 'qwertyuiopasdfghjklzxcvbnm';
const greek = ';ςερτυθιοπασδφγηξκλζχψωβνμ';

export function convertKeyboardLayout(value: string, direction: 'el' | 'en' = 'el'): string {
  if (direction === 'en') {
    return value.replace(/[\p{Script=Greek};]\p{M}*/gu, letter => {
      const [base, ...marks] = letter.normalize('NFD');
      const index = greek.indexOf(base.toLowerCase());
      if (index < 0 || marks.some(mark => mark !== '\u0301' && mark !== '\u0308')) return letter;
      return (marks.includes('\u0308') ? ':' : '') + (marks.includes('\u0301') ? ';' : '') +
        (base === base.toLowerCase() ? latin[index] : latin[index].toUpperCase());
    });
  }
  return value.replace(/(?::;(?=[iyIY])|:(?=[iyIY])|;(?=[aehiovyAEHIOVY]))?[a-zA-Z]/g, keys => {
    const key = keys.slice(-1);
    const letter = greek[latin.indexOf(key.toLowerCase())];
    const base = key === key.toLowerCase() ? letter : letter.toUpperCase();
    return (base + (keys.includes(':') ? '\u0308' : '') + (keys.includes(';') ? '\u0301' : '')).normalize('NFC');
  });
}
