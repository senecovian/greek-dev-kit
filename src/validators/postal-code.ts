export function validatePostalCode(value: string): boolean {
  return /^\d{3} ?\d{2}$/.test(value.trim());
}

export function formatPostalCode(value: string): string {
  if (!validatePostalCode(value)) throw new RangeError('Invalid postal code');
  const digits = value.trim().replace(' ', '');
  return digits.slice(0, 3) + ' ' + digits.slice(3);
}
