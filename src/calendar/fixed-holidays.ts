import type { Holiday } from './types';
import { assertYear } from './dates';

export function getFixedHolidays(year: number): Holiday[] {
  assertYear(year);
  return [
    ['01-01', 'New Year’s Day'],
    ['01-06', 'Epiphany'],
    ['03-25', 'Independence Day'],
    ['08-15', 'Assumption'],
    ['10-28', 'Ochi Day'],
    ['12-25', 'Christmas Day'],
    ['12-26', 'Second Day of Christmas']
  ].map(([date, name]) => ({ date: year + '-' + date, name, kind: 'mandatory' }));
}
