import type { Decimal, VATBreakdown } from './types';

function fraction(value: Decimal): [bigint, bigint] {
  if (typeof value === 'number' && !Number.isFinite(value)) throw new RangeError('Expected a finite decimal');
  const match = /^([+-]?)(\d+)(?:\.(\d+))?$/.exec(String(value));
  if (!match) throw new RangeError('Expected a plain decimal without exponent notation');
  const decimals = match[3] ?? '';
  if (match[2].length + decimals.length > 100) throw new RangeError('Decimal exceeds supported precision');
  const numerator = BigInt(match[2] + decimals) * (match[1] === '-' ? -1n : 1n);
  return [numerator, 10n ** BigInt(decimals.length)];
}

function round(n: bigint, d: bigint): bigint {
  const magnitude = n < 0n ? -n : n;
  const result = (2n * magnitude + d) / (2n * d);
  return n < 0n ? -result : result;
}

function cents(value: Decimal): bigint {
  const [n, d] = fraction(value);
  return round(n * 100n, d);
}

function rateFraction(rate: Decimal): [bigint, bigint] {
  const [n, d] = fraction(rate);
  if (n < 0n) throw new RangeError('VAT rate cannot be negative');
  return [n, d * 100n];
}

function money(value: bigint): string {
  const magnitude = value < 0n ? -value : value;
  return (value < 0n ? '-' : '') + String(magnitude / 100n) + '.' + String(magnitude % 100n).padStart(2, '0');
}

export function calculateVAT(net: Decimal, rate: Decimal = 24): VATBreakdown {
  const amount = cents(net);
  const [n, d] = rateFraction(rate);
  const vat = round(amount * n, d);
  return { net: money(amount), vat: money(vat), gross: money(amount + vat), rate: String(rate) };
}

export function addVAT(net: Decimal, rate: Decimal = 24): string {
  return calculateVAT(net, rate).gross;
}

export function removeVAT(gross: Decimal, rate: Decimal = 24): VATBreakdown {
  const amount = cents(gross);
  const [n, d] = rateFraction(rate);
  const net = round(amount * d, d + n);
  return { net: money(net), vat: money(amount - net), gross: money(amount), rate: String(rate) };
}
