import { getOrthodoxEaster } from './orthodox-easter';
import { shiftDate } from './dates';
import type { Holiday } from './types';

export function getMovableHolidays(year: number): Holiday[] {
  const easter = getOrthodoxEaster(year);
  return [
    { date: shiftDate(easter, -48), name: 'Clean Monday', kind: 'optional' },
    { date: shiftDate(easter, -2), name: 'Good Friday', kind: 'religious' },
    { date: easter, name: 'Orthodox Easter Sunday', kind: 'religious' },
    { date: shiftDate(easter, 1), name: 'Easter Monday', kind: 'mandatory' },
    { date: shiftDate(easter, 39), name: 'Ascension', kind: 'religious' },
    { date: shiftDate(easter, 49), name: 'Pentecost', kind: 'religious' },
    { date: shiftDate(easter, 50), name: 'Holy Spirit Monday', kind: 'optional' }
  ];
}
