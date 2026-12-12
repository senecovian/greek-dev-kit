export function validateAFM(value: string): boolean {
  const digits = value.trim().replace(/^EL/i, '');
  if (!/^\d{9}$/.test(digits) || digits === '000000000') return false;
  let sum = 0;
  for (let i = 0; i < 8; i++) sum += Number(digits[i]) * 2 ** (8 - i);
  return sum % 11 % 10 === Number(digits[8]);
}

export function normalizeAFM(value: string): string {
  if (!validateAFM(value)) throw new RangeError('Invalid AFM');
  return value.trim().slice(-9);
}
