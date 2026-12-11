import { calculateVAT, getOrthodoxEaster, normalizeGreek } from '../src';

export const example = {
  vat: calculateVAT('100.00', 24),
  easter: getOrthodoxEaster(2026),
  city: normalizeGreek('Θεσσαλονίκη')
};
