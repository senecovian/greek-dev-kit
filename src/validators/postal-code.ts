export function validatePostalCode(value: string): boolean {
  return /^\d{3} ?\d{2}$/.test(value.trim());
}
