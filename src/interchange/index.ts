import { normalizeGreek } from '../text/normalize';

export type GreekEncoding = 'utf-8' | 'windows-1253' | 'iso-8859-7';

export function decodeGreekText(bytes: Uint8Array, encoding: GreekEncoding): string {
  return new TextDecoder(encoding, { fatal: true }).decode(bytes);
}

export function encodeGreekText(value: string, encoding: GreekEncoding, bom = false): Uint8Array {
  if (/\p{Cs}/u.test(value)) throw new RangeError('Unpaired surrogate');
  if (encoding === 'utf-8') return new TextEncoder().encode((bom ? '\ufeff' : '') + value);
  if (bom) throw new RangeError('BOM requires UTF-8');
  if (encoding !== 'windows-1253' && encoding !== 'iso-8859-7') throw new RangeError('Unsupported encoding');
  const decoder = new TextDecoder(encoding);
  const bytes = new Map<string, number>();
  for (let byte = 0; byte < 256; byte++) {
    const character = decoder.decode(Uint8Array.of(byte));
    if (character !== '\ufffd') bytes.set(character, byte);
  }
  return Uint8Array.from(Array.from(value, char => {
    const byte = bytes.get(char);
    if (byte === undefined) throw new RangeError('Character not representable in ' + encoding);
    return byte;
  }));
}

export function convertGreekEncoding(bytes: Uint8Array, from: GreekEncoding, to: GreekEncoding): Uint8Array {
  return encodeGreekText(decodeGreekText(bytes, from), to);
}

export function normalizeColumnName(value: string): string {
  return normalizeGreek(value).replace(/[^\p{L}\d]+/gu, '_').replace(/^_|_$/g, '');
}

export function sanitizeFilename(value: string): string {
  const name = value.normalize('NFC').replace(/[<>:"/\\|?*\p{Cc}]/gu, '_').trim().replace(/[. ]+$/, '');
  if (!name) throw new RangeError('Empty filename');
  return /^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(name) ? '_' + name : name;
}

export function formatFixedWidth(values: readonly string[], widths: readonly number[]): string {
  if (values.length !== widths.length) throw new RangeError('Field count mismatch');
  return values.map((value, i) => {
    const width = widths[i];
    const length = [...value].length;
    if (!Number.isSafeInteger(width) || width < length || /[\r\n]/.test(value)) throw new RangeError('Invalid field width or value');
    return value + ' '.repeat(width - length);
  }).join('');
}

function checkDelimiter(delimiter: string): void {
  if (delimiter.length !== 1 || /["\r\n]/.test(delimiter)) throw new RangeError('Invalid delimiter');
}

export function parseGreekCSV(value: string, delimiter = ';'): string[][] {
  checkDelimiter(delimiter);
  const input = value.replace(/^\ufeff/, '');
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let quoted = false;
  let closed = false;
  for (let i = 0; i < input.length; i++) {
    const c = input[i];
    if (quoted) {
      if (c !== '"') field += c;
      else if (input[i + 1] === '"') {
        field += '"';
        i++;
      } else {
        quoted = false;
        closed = true;
      }
    } else if (c === delimiter || c === '\n' || c === '\r') {
      row.push(field);
      field = '';
      closed = false;
      if (c !== delimiter) {
        rows.push(row);
        row = [];
        if (c === '\r' && input[i + 1] === '\n') i++;
      }
    } else if (closed || (c === '"' && field)) throw new RangeError('Unexpected CSV character');
    else if (c === '"') quoted = true;
    else field += c;
  }
  if (quoted) throw new RangeError('Unclosed CSV field');
  if (row.length || field || closed) rows.push([...row, field]);
  return rows;
}

export function formatGreekCSV(rows: readonly (readonly string[])[], delimiter = ';', escapeFormulas = true): string {
  checkDelimiter(delimiter);
  return rows.map(row => {
    if (!row.length) throw new RangeError('Expected at least one field');
    return row.map(value => {
      const prefix = escapeFormulas && /^(?:[\t\r\n]|\s*[=+@＝＋＠－-])/u.test(value) ? "'" : '';
      return '"' + prefix + value.replace(/"/g, '""') + '"';
    }).join(delimiter);
  }).join('\r\n');
}
