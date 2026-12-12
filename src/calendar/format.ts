import { assertYear, parseDate } from './dates';

function calendarDate(value: string): Date {
  const date = parseDate(value);
  assertYear(date.getUTCFullYear());
  return date;
}

export function parseGreekDate(value: string): string {
  const parts = /^(\d{1,2})([./-])(\d{1,2})\2(\d{4})$/.exec(value.trim());
  if (!parts) throw new RangeError('Expected day, month and four-digit year');
  const iso = parts[4] + '-' + parts[3].padStart(2, '0') + '-' + parts[1].padStart(2, '0');
  calendarDate(iso);
  return iso;
}

export function getGreekMonthName(month: number, form: 'nominative' | 'genitive' = 'nominative'): string {
  if (!Number.isInteger(month) || month < 1 || month > 12) throw new RangeError('Invalid month');
  const date = Date.UTC(2000, month - 1, 1);
  const parts = new Intl.DateTimeFormat('el-GR', {
    timeZone: 'UTC', month: 'long', day: form === 'genitive' ? 'numeric' : undefined
  }).formatToParts(date);
  const name = parts.find(part => part.type === 'month');
  if (!name) throw new Error('Missing month name');
  return name.value;
}

export function getGreekWeekdayName(day: number, style: 'long' | 'short' = 'long'): string {
  if (!Number.isInteger(day) || day < 0 || day > 6) throw new RangeError('Invalid weekday');
  return new Intl.DateTimeFormat('el-GR', { timeZone: 'UTC', weekday: style }).format(Date.UTC(2023, 0, 1 + day));
}

export function formatGreekDate(value: string, weekday = false): string {
  return new Intl.DateTimeFormat('el-GR', { timeZone: 'UTC', dateStyle: weekday ? 'full' : 'long' }).format(calendarDate(value));
}

export function formatGreekDateTime(instant: Date | number): string {
  if (!(instant instanceof Date) && !Number.isFinite(instant)) throw new RangeError('Expected a Date or epoch milliseconds');
  return new Intl.DateTimeFormat('el-GR', { timeZone: 'Europe/Athens', dateStyle: 'long', timeStyle: 'short' }).format(instant);
}

export function getTaxQuarter(value: string) {
  const date = calendarDate(value);
  const year = date.getUTCFullYear();
  const quarter = Math.floor(date.getUTCMonth() / 3) + 1;
  return { year, quarter, start: new Date(Date.UTC(year, quarter * 3 - 3, 1)).toISOString().slice(0, 10),
    end: new Date(Date.UTC(year, quarter * 3, 0)).toISOString().slice(0, 10) };
}
