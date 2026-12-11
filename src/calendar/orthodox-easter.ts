import { assertYear, shiftDate } from './dates';

export function getOrthodoxEaster(year: number): string {
  assertYear(year);
  const a = year % 4;
  const b = year % 7;
  const c = year % 19;
  const d = (19 * c + 15) % 30;
  const e = (2 * a + 4 * b - d + 34) % 7;
  const month = Math.floor((d + e + 114) / 31);
  const day = (d + e + 114) % 31 + 1;
  const julian = year + '-' + String(month).padStart(2, '0') + '-' + String(day).padStart(2, '0');
  return shiftDate(julian, Math.floor(year / 100) - Math.floor(year / 400) - 2);
}
