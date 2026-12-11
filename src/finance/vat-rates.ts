import type { VATRates, VATRegion } from './types';

export function getVATRates(region: VATRegion = 'mainland', effectiveDate = '2026-01-01'): VATRates {
  const date = new Date(effectiveDate + 'T00:00:00Z');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(effectiveDate) || !Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== effectiveDate) {
    throw new RangeError('Expected a valid ISO calendar date');
  }
  if (effectiveDate < '2026-01-01' || effectiveDate > '2026-12-11') {
    throw new RangeError('VAT snapshot covers 2026-01-01 through 2026-12-11 only');
  }
  if (region === 'eligible-island') {
    return { standard: 17, reduced: 9, superReduced: 4, specialReduced: 3, region, effectiveFrom: '2026-01-01' };
  }
  if (region !== 'mainland') throw new RangeError('Unknown VAT region');
  return { standard: 24, reduced: 13, superReduced: 6, specialReduced: 4, region, effectiveFrom: '2026-01-01' };
}
