import { getOrthodoxEaster } from './orthodox-easter';
import { shiftDate } from './dates';
import type { Holiday, HolidayLanguage } from './types';

export function getMovableHolidays(year: number, language: HolidayLanguage = 'en'): Holiday[] {
  const easter = getOrthodoxEaster(year);
  if (language !== 'el' && language !== 'en') throw new RangeError('Unknown holiday language');
  const greek = language === 'el';
  return [
    { date: shiftDate(easter, -48), name: greek ? 'Καθαρά Δευτέρα' : 'Clean Monday', kind: 'optional' },
    { date: shiftDate(easter, -2), name: greek ? 'Μεγάλη Παρασκευή' : 'Good Friday', kind: 'religious' },
    { date: easter, name: greek ? 'Κυριακή του Πάσχα' : 'Orthodox Easter Sunday', kind: 'religious' },
    { date: shiftDate(easter, 1), name: greek ? 'Δευτέρα του Πάσχα' : 'Easter Monday', kind: 'mandatory' },
    { date: shiftDate(easter, 39), name: greek ? 'Ανάληψη' : 'Ascension', kind: 'religious' },
    { date: shiftDate(easter, 49), name: greek ? 'Πεντηκοστή' : 'Pentecost', kind: 'religious' },
    { date: shiftDate(easter, 50), name: greek ? 'Αγίου Πνεύματος' : 'Holy Spirit Monday', kind: 'optional' }
  ];
}
