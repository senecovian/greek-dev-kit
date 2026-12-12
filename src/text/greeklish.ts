import { letters, reverse } from './mappings';
import { removeAccents } from './remove-accents';

export type GreeklishMode = 'standard' | 'informal';

function preserveCase(source: string, target: string, next = ''): string {
  const followedByLowercase = /\p{Ll}/u.test(next);
  if (!followedByLowercase && source === source.toUpperCase()) return target.toUpperCase();
  if (source[0] !== source[0].toLowerCase()) return target[0].toUpperCase() + target.slice(1);
  return target;
}

export function toGreeklish(value: string, mode: GreeklishMode = 'standard'): string {
  const chars = [...value.normalize('NFC')];
  let result = '';
  for (let i = 0; i < chars.length; i++) {
    const current = chars[i];
    const next = chars[i + 1] ?? '';
    const a = removeAccents(current).toLowerCase();
    const b = removeAccents(next).toLowerCase();
    const pair = a + b;
    let mapped: string | undefined;
    if (mode === 'standard' && !/[\u0308]/u.test(next.normalize('NFD'))) {
      if (pair === 'ου') mapped = 'ou';
      else if (pair === 'αυ' || pair === 'ευ' || pair === 'ηυ') {
        const following = removeAccents(chars[i + 2] ?? '').toLowerCase();
        mapped = (a === 'η' ? 'i' : letters[a]) + (/[αεηιουωβγδζλμνρ]/u.test(following) ? 'v' : 'f');
      } else if (pair === 'γγ') mapped = 'ng';
      else if (pair === 'γκ') mapped = 'gk';
      else if (pair === 'γξ') mapped = 'nx';
      else if (pair === 'γχ') mapped = 'nch';
      else if (pair === 'μπ') mapped = i === 0 || !/\p{L}/u.test(chars[i - 1]) ? 'b' : 'mp';
    }
    if (mapped !== undefined) {
      result += preserveCase(current + next, mapped);
      i++;
    } else {
      const replacement = mode === 'informal' && a === 'χ' ? 'x' : letters[a];
      result += replacement === undefined ? current : preserveCase(current, replacement, next);
    }
  }
  return result;
}

export function fromGreeklish(value: string): string {
  return value.replace(/[A-Za-z38]+/g, word => {
    if (!/[A-Za-z]/.test(word)) return word;
    let output = '';
    for (let i = 0; i < word.length; i++) {
      const pair = word.slice(i, i + 2);
      const mapped = pair.length === 2 ? reverse[pair.toLowerCase()] : undefined;
      if (mapped !== undefined) {
        output += preserveCase(pair, mapped);
        i++;
      } else {
        const c = word[i];
        const replacement = reverse[c.toLowerCase()];
        output += replacement === undefined ? c : preserveCase(c, replacement, word[i + 1]);
      }
    }
    return output.replace(/σ$/u, 'ς');
  });
}
