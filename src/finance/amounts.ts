import { numberToGreekWords } from '../text/numbers';
import { cents, fraction, money, round } from './decimal';
import type { Decimal, VATLine } from './types';
import { calculateVAT } from './vat';

export function parseGreekNumber(input: string): string {
  const match = /^([+-]?)(\d+|\d{1,3}(?:\.\d{3})+)(?:,(\d+))?$/.exec(input.trim());
  if (!match) throw new RangeError('Invalid Greek number');
  const value = match[1] + match[2].replace(/\./g, '') + (match[3] ? '.' + match[3] : '');
  fraction(value);
  return value;
}

export function parseCurrency(input: string): string {
  return parseGreekNumber(input.trim().replace(/^(?:€|EUR)\s*|\s*(?:€|EUR)$/i, ''));
}

function scaleOf(places: number): bigint {
  if (!Number.isInteger(places) || places < 0 || places > 100) throw new RangeError('Expected 0 to 100 decimal places');
  return 10n ** BigInt(places);
}

export function toMinorUnits(value: Decimal, places = 2): bigint {
  const [n, d] = fraction(value);
  return round(n * scaleOf(places), d);
}

export function fromMinorUnits(value: bigint, places = 2): string {
  scaleOf(places);
  if (typeof value !== 'bigint') throw new TypeError('Expected bigint');
  if (places === 2) return money(value);
  if (places === 0) return String(value);
  const digits = String(value < 0n ? -value : value).padStart(places + 1, '0');
  return (value < 0n ? '-' : '') + digits.slice(0, -places) + '.' + digits.slice(-places);
}

export function roundAmount(value: Decimal, places = 2, mode: 'half-away' | 'half-even' | 'truncate' = 'half-away'): string {
  const [n, d] = fraction(value);
  const scaled = n * scaleOf(places);
  const whole = scaled / d;
  const tie = 2n * ((scaled < 0n ? -scaled : scaled) % d) === d;
  if (mode === 'truncate' || (mode === 'half-even' && tie && whole % 2n === 0n)) return fromMinorUnits(whole, places);
  if (mode !== 'half-away' && mode !== 'half-even') throw new RangeError('Invalid rounding mode');
  return fromMinorUnits(round(scaled, d), places);
}

export function formatGreekNumber(value: Decimal, places?: number): string {
  fraction(value);
  const [integer, decimals] = (places === undefined ? String(value) : roundAmount(value, places)).split('.');
  const digits = String(BigInt(integer)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return (integer.startsWith('-') && BigInt(integer) === 0n ? '-' : '') + digits + (decimals ? ',' + decimals : '');
}

function percent(amount: bigint, rate: Decimal, capped = false): bigint {
  const [n, d] = fraction(rate);
  if (n < 0n || (capped && n > 100n * d)) throw new RangeError('Invalid percentage');
  return round(amount * n, 100n * d);
}

export function calculateDiscount(price: Decimal, value: Decimal, kind: 'percent' | 'fixed' = 'percent') {
  const original = cents(price);
  if (kind !== 'percent' && kind !== 'fixed') throw new RangeError('Unknown discount kind');
  const discount = kind === 'fixed' ? cents(value) : percent(original, value, true);
  if (discount < 0n || discount > original) throw new RangeError('Invalid discount');
  return { original: money(original), discount: money(discount), total: money(original - discount) };
}

export function calculateMarkup(cost: Decimal, rate: Decimal): string {
  const base = cents(cost);
  return money(base + percent(base, rate));
}

export function calculateWithholdingTax(base: Decimal, rate: Decimal): string {
  return money(percent(cents(base), rate, true));
}

export function calculateMargin(cost: Decimal, price: Decimal): string {
  const sale = cents(price);
  if (sale <= 0n) throw new RangeError('Expected a positive sale price');
  return money(round((sale - cents(cost)) * 10000n, sale));
}

export function calculatePricePerUnit(amount: Decimal, quantity: Decimal, places = 2): string {
  const [n, d] = fraction(amount);
  const [q, scale] = fraction(quantity);
  if (q <= 0n) throw new RangeError('Expected a positive quantity');
  return fromMinorUnits(round(n * scale * scaleOf(places), d * q), places);
}

export function allocateAmount(amount: Decimal, weights: readonly bigint[]): string[] {
  if (weights.some(weight => typeof weight !== 'bigint' || weight < 0n)) throw new RangeError('Invalid allocation weight');
  const sum = weights.reduce((total, weight) => total + weight, 0n);
  if (!sum) throw new RangeError('At least one positive weight is required');
  const total = cents(amount);
  const sign = total < 0n ? -1n : 1n;
  const products = weights.map(weight => weight * total * sign);
  const shares = products.map(product => product / sum);
  const remaining = total * sign - shares.reduce((a, b) => a + b, 0n);
  const order = products.map((product, index) => ({ index, remainder: product % sum }));
  order.sort((a, b) => a.remainder === b.remainder ? 0 : a.remainder > b.remainder ? -1 : 1);
  for (let i = 0; i < remaining; i++) shares[order[i].index]++;
  return shares.map(share => money(share * sign));
}

export function splitInstallments(amount: Decimal, count: number): string[] {
  if (!Number.isSafeInteger(count) || count < 1 || count > 100000) throw new RangeError('Expected 1 to 100000 installments');
  return allocateAmount(amount, Array<bigint>(count).fill(1n));
}

export interface InvoiceLine extends VATLine {
  discount?: { kind: 'fixed' | 'percent'; value: Decimal };
}

export function calculateInvoiceTotals(lines: Iterable<InvoiceLine>, deductions: Decimal = 0) {
  let net = 0n;
  let vat = 0n;
  let discount = 0n;
  for (const line of lines) {
    const reduction = line.discount && calculateDiscount(line.net, line.discount.value, line.discount.kind);
    const amounts = calculateVAT(reduction?.total ?? line.net, line.rate);
    net += cents(amounts.net);
    vat += cents(amounts.vat);
    if (reduction) discount += cents(reduction.discount);
  }
  const withheld = cents(deductions);
  if (withheld < 0n) throw new RangeError('Negative deductions');
  return { net: money(net), vat: money(vat), gross: money(net + vat), discount: money(discount),
    deductions: money(withheld), payable: money(net + vat - withheld) };
}

export function amountToGreekWords(value: Decimal): string {
  const total = cents(value);
  const absolute = total < 0n ? -total : total;
  const coins = absolute % 100n;
  const euros = numberToGreekWords(absolute / 100n) + ' ευρώ';
  return (total < 0n ? 'μείον ' : '') + euros + ' και ' + numberToGreekWords(coins) + (coins === 1n ? ' λεπτό' : ' λεπτά');
}
