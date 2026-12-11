import type { AddressProvider, AddressQueryOptions, AddressRecord } from './types';

export function autocompleteAddress(query: string, provider: AddressProvider, options?: AddressQueryOptions): readonly AddressRecord[] {
  return provider.search(query, options);
}
