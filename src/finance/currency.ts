export function formatCurrency(amount: number | bigint, currency = 'EUR', locale = 'el-GR'): string {
  if (typeof amount === 'number' && !Number.isFinite(amount)) throw new RangeError('Expected a finite amount');
  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(amount);
}
