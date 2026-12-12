import { calculateVATByRate, calculateVATTotals, formatCurrency, getHolidays, normalizeGreek } from '../src';

const lines = [
  { net: '10.00', rate: 24 },
  { net: '5.00', rate: 13 },
  { net: '2.50', rate: '24.00' }
];

export const example = {
  vat: calculateVATByRate(lines),
  total: formatCurrency(calculateVATTotals(lines).gross),
  holidays: getHolidays(2026, { language: 'el' }),
  city: normalizeGreek('Θεσσαλονίκη')
};
