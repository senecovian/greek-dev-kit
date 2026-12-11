export type HolidayKind = 'mandatory' | 'optional' | 'religious' | 'regional' | 'pending';
export interface Holiday {
  date: string;
  name: string;
  kind: HolidayKind;
}
export interface HolidayOptions {
  labourDayTransfers?: Readonly<Record<number, string>>;
  regionalHolidays?: readonly Holiday[];
}
export interface WorkingDayOptions extends HolidayOptions {
  weekend?: readonly number[];
  excludedKinds?: readonly HolidayKind[];
}
