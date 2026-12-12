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
