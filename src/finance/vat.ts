import type { Decimal, VATBreakdown, VATLine, VATTotals } from './types';
import { cents, money, rateFraction, round } from './decimal';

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
