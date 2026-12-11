import { parseDate, shiftDate } from './dates';
import { getHolidays } from './holidays';
import type { WorkingDayOptions } from './types';

function rules(options: WorkingDayOptions) {
  const weekend = new Set(options.weekend ?? [0, 6]);
  if ([...weekend].some(day => !Number.isInteger(day) || day < 0 || day > 6) || weekend.size === 7) throw new RangeError('Invalid weekend configuration');
  const kinds = new Set(options.excludedKinds ?? ['mandatory', 'regional']);
  const years = new Map<number, Set<string>>();
  return (value: string): boolean => {
    const date = parseDate(value);
    const year = date.getUTCFullYear();
    let holidays = years.get(year);
    if (!holidays) {
      holidays = new Set(getHolidays(year, options).filter(h => kinds.has(h.kind)).map(h => h.date));
      years.set(year, holidays);
    }
    return !weekend.has(date.getUTCDay()) && !holidays.has(value);
  };
}

export function isWorkingDay(date: string, options: WorkingDayOptions = {}): boolean {
  return rules(options)(date);
}

export function getWorkingDays(start: string, end: string, options: WorkingDayOptions = {}): string[] {
  parseDate(start);
  parseDate(end);
  if (start > end) throw new RangeError('Start date must not follow end date');
  const working = rules(options);
  const days: string[] = [];
  for (let date = start; ; date = shiftDate(date, 1)) {
    if (working(date)) days.push(date);
    if (date === end) break;
  }
  return days;
}

export function addWorkingDays(start: string, count: number, options: WorkingDayOptions = {}): string {
  parseDate(start);
  if (!Number.isSafeInteger(count)) throw new RangeError('Working day count must be a safe integer');
  const working = rules(options);
  let date = start;
  const direction = Math.sign(count);
  let remaining = Math.abs(count);
  while (remaining > 0) {
    date = shiftDate(date, direction);
    if (working(date)) remaining--;
  }
  return date;
}
