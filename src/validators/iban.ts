const formats: Readonly<Record<string, string>> = {
  AD: '8n12c', AE: '19n', AL: '8n16c', AT: '16n', AZ: '4a20c', BA: '16n',
  BE: '12n', BG: '4a6n8c', BH: '4a14c', BI: '23n', BR: '8c15n2c', BY: '4c4n16c',
  CH: '5n12c', CR: '18n', CY: '8n16c', CZ: '20n', DE: '18n', DJ: '23n',
  DK: '14n', DO: '4c20n', EE: '16n', EG: '25n', ES: '20n', FI: '14n',
  FK: '2a12n', FO: '14n', FR: '10n11c2n', GB: '4a14n', GE: '2a16n', GI: '4a15c',
  GL: '14n', GR: '7n16c', GT: '24c', HN: '4a20n', HR: '17n', HU: '24n',
  IE: '4a14n', IL: '19n', IQ: '4a15n', IS: '22n', IT: '1a10n12c', JO: '4a4n18c',
  KW: '4a22c', KZ: '3n13c', LB: '4n20c', LC: '4a24c', LI: '5n12c', LT: '16n',
  LU: '3n13c', LV: '4a13c', LY: '21n', MC: '10n11c2n', MD: '20c', ME: '18n',
  MK: '3n10c2n', MN: '16n', MR: '23n', MT: '4a5n18c', MU: '4a19n3a', NI: '4a20n',
  NL: '4a10n', NO: '11n', OM: '3n16c', PK: '4a16c', PL: '24n', PS: '4a21c',
  PT: '21n', QA: '4a21c', RO: '4a16c', RS: '18n', RU: '14n15c', SA: '2n18c',
  SC: '4a20n3a', SD: '14n', SE: '20n', SI: '15n', SK: '20n', SM: '1a10n12c',
  SO: '19n', ST: '21n', SV: '4a20n', TL: '19n', TN: '20n', TR: '6n16c',
  UA: '6n19c', VA: '18n', VG: '4a16n', XK: '16n', YE: '4a4n18c'
};

const classes: Readonly<Record<string, string>> = { n: '[0-9]', a: '[A-Z]', c: '[A-Z0-9]' };
const patterns = new Map(Object.entries(formats).map(([country, format]) => [
  country,
  new RegExp('^' + format.replace(/(\d+)([nac])/g, (_, count: string, kind: string) => classes[kind] + '{' + count + '}') + '$')
]));

function compact(value: string): string {
  return value.replace(/\s/g, '').replace(/[a-z]/g, c => c.toUpperCase());
}

function validIBAN(iban: string): boolean {
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(iban)) return false;
  const country = iban.slice(0, 2);
  if (!patterns.get(country)?.test(iban.slice(4))) return false;
  const check = Number(iban.slice(2, 4));
  if (check < 2 || check > 98) return false;
  let remainder = 0;
  for (const char of iban.slice(4) + iban.slice(0, 4)) {
    const code = char.charCodeAt(0);
    remainder = code >= 65 ? (remainder * 100 + code - 55) % 97 : (remainder * 10 + code - 48) % 97;
  }
  return remainder === 1;
}

export function validateIBAN(value: string): boolean {
  return validIBAN(compact(value));
}

export function validateGreekIBAN(value: string): boolean {
  const iban = compact(value);
  return iban.startsWith('GR') && validIBAN(iban);
}

export function normalizeIBAN(value: string): string {
  const iban = compact(value);
  if (!validIBAN(iban)) throw new RangeError('Invalid IBAN');
  return iban;
}

export function formatIBAN(value: string): string {
  return normalizeIBAN(value).replace(/.{4}(?=.)/g, '$& ');
}
