export function validateAMKA(value: string): boolean {
  const digits = value.trim();
  if (!/^\d{11}$/.test(digits)) return false;
  const day = Number(digits.slice(0, 2));
  const month = Number(digits.slice(2, 4));
  const year = Number(digits.slice(4, 6));
  const validDate = [1900 + year, 2000 + year].some(y => {
    const date = new Date(Date.UTC(y, month - 1, day));
    return date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
  });
  if (!validDate) return false;
  let sum = 0;
  for (let i = 0; i < digits.length; i++) {
    const n = Number(digits[i]) * (i % 2 === 1 ? 2 : 1);
    sum += n > 9 ? n - 9 : n;
  }
  return sum % 10 === 0;
}
