import { assertYear, parseDate, shiftDate } from './dates';
import { getHolidays } from './holidays';
import type { WorkingDayOptions } from './types';

function rules(options: WorkingDayOptions) {
  const weekend = new Set(options.weekend ?? [0, 6]);
  if ([...weekend].some(day => !Number.isInteger(day) || day < 0 || day > 6) || weekend.size === 7) throw new RangeError('Invalid weekend configuration');
  const kinds = new Set(options.excludedKinds ?? ['mandatory', 'regional']);
  const years = new Map<number, Set<string>>();
  return (date: Date): boolean => {
    const year = date.getUTCFullYear();
    let holidays = years.get(year);
    if (!holidays) {
      holidays = new Set(getHolidays(year, options).filter(h => kinds.has(h.kind)).map(h => h.date));
      years.set(year, holidays);
    }
    return !weekend.has(date.getUTCDay()) && !holidays.has(date.toISOString().slice(0, 10));
  };
}

export function isWorkingDay(date: string, options: WorkingDayOptions = {}): boolean {
  return rules(options)(parseDate(date));
}

function scanWorkingDays(start: string, end: string, options: WorkingDayOptions, days?: string[]): number {
  const date = parseDate(start);
  const last = parseDate(end);
  assertYear(date.getUTCFullYear());
  assertYear(last.getUTCFullYear());
  if (start > end) throw new RangeError('Start date must not follow end date');
  const working = rules(options);
  let count = 0;
  for (; date <= last; date.setUTCDate(date.getUTCDate() + 1)) {
    if (!working(date)) continue;
    count++;
    days?.push(date.toISOString().slice(0, 10));
  }
  return count;
}

export function getWorkingDays(start: string, end: string, options: WorkingDayOptions = {}): string[] {
  const days: string[] = [];
  scanWorkingDays(start, end, options, days);
  return days;
}

export function countWorkingDays(start: string, end: string, options: WorkingDayOptions = {}): number {
  return scanWorkingDays(start, end, options);
}

export function addWorkingDays(start: string, count: number, options: WorkingDayOptions = {}): string {
  const date = parseDate(start);
  assertYear(date.getUTCFullYear());
  if (!Number.isSafeInteger(count)) throw new RangeError('Working day count must be a safe integer');
  const working = rules(options);
  const direction = Math.sign(count);
  let remaining = Math.abs(count);
  while (remaining > 0) {
    date.setUTCDate(date.getUTCDate() + direction);
    if (working(date)) remaining--;
  }
  return date.toISOString().slice(0, 10);
}

export function getNextWorkingDay(start: string, options?: WorkingDayOptions): string {
  return addWorkingDays(start, 1, options);
}

export function getPreviousWorkingDay(start: string, options?: WorkingDayOptions): string {
  return addWorkingDays(start, -1, options);
}

export function getLastWorkingDayOfMonth(year: number, month: number, options?: WorkingDayOptions): string | undefined {
  assertYear(year);
  if (!Number.isInteger(month) || month < 1 || month > 12) throw new RangeError('Invalid month');
  const end = new Date(Date.UTC(year, month, 0)).toISOString().slice(0, 10);
  return getWorkingDays(end.slice(0, 8) + '01', end, options).at(-1);
}

export function calculateDueDate(start: string, days: number, adjustment: 'none' | 'next' | 'previous' = 'none', options?: WorkingDayOptions): string {
  assertYear(parseDate(start).getUTCFullYear());
  if (!Number.isSafeInteger(days) || days < 0) throw new RangeError('Expected nonnegative calendar days');
  if (!['none', 'next', 'previous'].includes(adjustment)) throw new RangeError('Unknown adjustment');
  const due = shiftDate(start, days);
  assertYear(parseDate(due).getUTCFullYear());
  if (adjustment === 'none' || isWorkingDay(due, options)) return due;
  return addWorkingDays(due, adjustment === 'next' ? 1 : -1, options);
}
