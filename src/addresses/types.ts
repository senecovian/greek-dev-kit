export interface AddressRecord {
  postalCode: string;
  city: string;
  street?: string;
  region?: string;
  aliases?: readonly string[];
}
export interface AddressQueryOptions {
  limit?: number;
  fuzzy?: boolean;
}
export interface AddressProvider {
  search(query: string, options?: AddressQueryOptions): readonly AddressRecord[];
  byPostalCode(postalCode: string): readonly AddressRecord[];
  byCity(city: string): readonly AddressRecord[];
}
