import { assertYear, parseDate, shiftDate } from './dates';
import { getFixedHolidays } from './fixed-holidays';
import { getMovableHolidays } from './movable-holidays';
import { getOrthodoxEaster } from './orthodox-easter';
import type { Holiday, HolidayOptions } from './types';

export function getHolidays(year: number, options: HolidayOptions = {}): Holiday[] {
  assertYear(year);
  const mayDay = year + '-05-01';
  const easter = getOrthodoxEaster(year);
  const transferRequired = parseDate(mayDay).getUTCDay() === 0 || (mayDay >= shiftDate(easter, -6) && mayDay <= shiftDate(easter, 1));
  const transfer = options.labourDayTransfers?.[year] ?? (year === 2024 ? '2024-05-07' : undefined);
  if (transfer !== undefined && parseDate(transfer).getUTCFullYear() !== year) throw new RangeError('Labour Day transfer must be in the requested year');
  const holidays: Holiday[] = [
    ...getFixedHolidays(year, options.language),
    ...getMovableHolidays(year, options.language),
    { date: transfer ?? mayDay, name: options.language === 'el' ? 'Πρωτομαγιά' : 'Labour Day', kind: transferRequired && !transfer ? 'pending' : 'mandatory' }
  ];
  for (const holiday of options.regionalHolidays ?? []) {
    if (parseDate(holiday.date).getUTCFullYear() === year) holidays.push({ ...holiday, kind: 'regional' });
  }
  return holidays.sort((a, b) => a.date.localeCompare(b.date));
}

export function isHoliday(date: string, options: HolidayOptions = {}): boolean {
  const year = parseDate(date).getUTCFullYear();
  return getHolidays(year, options).some(holiday => holiday.date === date && holiday.kind !== 'pending');
}

export function getHolidaysBetween(start: string, end: string, options: HolidayOptions = {}): Holiday[] {
  const first = parseDate(start).getUTCFullYear();
  const last = parseDate(end).getUTCFullYear();
  assertYear(first);
  assertYear(last);
  if (start > end) throw new RangeError('Start date must not follow end date');
  const result: Holiday[] = [];
  for (let year = first; year <= last; year++) {
    result.push(...getHolidays(year, options).filter(day => start <= day.date && day.date <= end));
  }
  return result;
}

export function getNextHoliday(start: string, options: HolidayOptions = {}): Holiday | undefined {
  const year = parseDate(start).getUTCFullYear();
  const next = getHolidays(year, options).find(day => day.date > start && day.kind !== 'pending');
  if (next || year === 9998) return next;
  return getHolidays(year + 1, options).find(day => day.kind !== 'pending');
}

export interface CalendarEntry {
  date: string;
  name: string;
}

export function getNameDays(date: string, records: readonly CalendarEntry[]): string[] {
  assertYear(parseDate(date).getUTCFullYear());
  return [...new Set(records.filter(entry => entry.date === date).map(entry => entry.name))];
}

export function getBankHolidays(year: number, records: readonly CalendarEntry[]): CalendarEntry[] {
  assertYear(year);
  return records.filter(entry => parseDate(entry.date).getUTCFullYear() === year)
    .sort((a, b) => a.date.localeCompare(b.date));
}
