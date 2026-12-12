import type { Decimal } from './types';

function isDecimal(value: string): value is `${number}` {
  return /^[+-]?\d+(?:\.\d+)?$/.test(value) && Number.isFinite(Number(value));
}

export function formatCurrency(amount: Decimal | bigint, currency = 'EUR', locale = 'el-GR'): string {
  if (typeof amount === 'string' && !isDecimal(amount)) throw new RangeError('Expected a finite plain decimal');
  if (typeof amount === 'number' && !Number.isFinite(amount)) throw new RangeError('Expected a finite amount');
  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(amount);
}
