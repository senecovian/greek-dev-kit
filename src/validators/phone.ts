export type GreekPhoneType = 'geographic' | 'mobile' | 'freephone' | 'shared-cost' | 'personal';

function national(value: string): string {
  const input = value.trim();
  if (!/^(?:(?:\+30|0030)[ -]?)?\d(?:[ -]?\d){9}$/.test(input)) return '';
  return input.replace(/[ -]/g, '').slice(-10);
}

export function getGreekPhoneType(value: string): GreekPhoneType | undefined {
  const number = national(value);
  if (/^2/.test(number)) return 'geographic';
  if (/^6(?:8[5-9]|9[01345789])/.test(number)) return 'mobile';
  if (number.startsWith('800')) return 'freephone';
  if (number.startsWith('801')) return 'shared-cost';
  if (number.startsWith('70')) return 'personal';
  return undefined;
}

export function validateGreekPhone(value: string): boolean {
  return getGreekPhoneType(value) !== undefined;
}

export function normalizeGreekPhone(value: string): string {
  if (!validateGreekPhone(value)) throw new RangeError('Unsupported Greek phone number');
  return '+30' + national(value);
}

export function formatGreekPhone(value: string): string {
  const digits = normalizeGreekPhone(value).slice(3);
  return '+30 ' + digits.slice(0, 3) + ' ' + digits.slice(3, 6) + ' ' + digits.slice(6);
}
