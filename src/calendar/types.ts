export type HolidayKind = 'mandatory' | 'optional' | 'religious' | 'regional' | 'pending';
export type HolidayLanguage = 'en' | 'el';
export interface Holiday {
  date: string;
  name: string;
  kind: HolidayKind;
}
export interface HolidayOptions {
  language?: HolidayLanguage;
  labourDayTransfers?: Readonly<Record<number, string>>;
  regionalHolidays?: readonly Holiday[];
}
export interface WorkingDayOptions extends HolidayOptions {
  weekend?: readonly number[];
  excludedKinds?: readonly HolidayKind[];
}
