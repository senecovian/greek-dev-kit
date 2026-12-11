export type Decimal = string | number;
export type VATRegion = 'mainland' | 'eligible-island';
export interface VATBreakdown {
  net: string;
  vat: string;
  gross: string;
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
