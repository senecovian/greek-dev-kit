import type { Holiday, HolidayLanguage } from './types';
import { assertYear } from './dates';

export function getFixedHolidays(year: number, language: HolidayLanguage = 'en'): Holiday[] {
  assertYear(year);
  if (language !== 'el' && language !== 'en') throw new RangeError('Unknown holiday language');
  return [
    ['01-01', 'New Year’s Day', 'Πρωτοχρονιά'],
    ['01-06', 'Epiphany', 'Θεοφάνια'],
    ['03-25', 'Independence Day', '25η Μαρτίου'],
    ['08-15', 'Assumption', 'Κοίμηση της Θεοτόκου'],
    ['10-28', 'Ochi Day', 'Επέτειος του Όχι'],
    ['12-25', 'Christmas Day', 'Χριστούγεννα'],
    ['12-26', 'Second Day of Christmas', 'Δεύτερη ημέρα των Χριστουγέννων']
  ].map(([date, en, el]) => ({ date: year + '-' + date, name: language === 'el' ? el : en, kind: 'mandatory' }));
}
