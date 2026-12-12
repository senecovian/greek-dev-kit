import type { Decimal, VATBreakdown, VATLine, VATTotals } from './types';

function fraction(value: Decimal): [bigint, bigint] {
  if (typeof value !== 'number' && typeof value !== 'string') throw new RangeError('Expected a decimal string or number');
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

function lineAmounts(net: Decimal, rate: Decimal) {
  const amount = cents(net);
  const [n, d] = rateFraction(rate);
  return { net: amount, vat: round(amount * n, d) };
}

function totals(net: bigint, vat: bigint): VATTotals {
  return { net: money(net), vat: money(vat), gross: money(net + vat) };
}

export function calculateVAT(net: Decimal, rate: Decimal = 24): VATBreakdown {
  const line = lineAmounts(net, rate);
  return { ...totals(line.net, line.vat), rate: String(rate) };
}

export function calculateVATTotals(lines: Iterable<VATLine>): VATTotals {
  let net = 0n;
  let vat = 0n;
  for (const line of lines) {
    const amounts = lineAmounts(line.net, line.rate);
    net += amounts.net;
    vat += amounts.vat;
  }
  return totals(net, vat);
}

export function calculateVATByRate(lines: Iterable<VATLine>): VATBreakdown[] {
  const groups = new Map<string, { net: bigint; vat: bigint }>();
  for (const { net, rate } of lines) {
    const amounts = lineAmounts(net, rate);
    const [whole, fraction = ''] = String(rate).split('.');
    const decimals = fraction.replace(/0+$/, '');
    const key = String(BigInt(whole)) + (decimals ? '.' + decimals : '');
    const group = groups.get(key);
    if (group) {
      group.net += amounts.net;
      group.vat += amounts.vat;
    } else {
      groups.set(key, amounts);
    }
  }
  return Array.from(groups, ([rate, group]) => ({ rate, ...totals(group.net, group.vat) }));
}

export function addVAT(net: Decimal, rate: Decimal = 24): string {
  return calculateVAT(net, rate).gross;
}

export function removeVAT(gross: Decimal, rate: Decimal = 24): VATBreakdown {
  const amount = cents(gross);
  const [n, d] = rateFraction(rate);
  const net = round(amount * d, d + n);
  return { ...totals(net, amount - net), rate: String(rate) };
}
