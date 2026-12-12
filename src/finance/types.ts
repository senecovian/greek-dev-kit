export type Decimal = string | number;
export type VATRegion = 'mainland' | 'eligible-island';
export interface VATLine {
  net: Decimal;
  rate: Decimal;
}
export interface VATTotals {
  net: string;
  vat: string;
  gross: string;
}
export interface VATBreakdown extends VATTotals {
  rate: string;
}
export interface VATRates {
  standard: number;
  reduced: number;
  superReduced: number;
  specialReduced: number;
  region: VATRegion;
  effectiveFrom: string;
}
