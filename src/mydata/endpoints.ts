import type { MyDataEnvironment } from './types';

export type MyDataEndpoint =
  | 'SendPaymentsMethod' | 'SendInvoices' | 'RequestDocs' | 'RequestTransmittedDocs' | 'CancelInvoice'
  | 'SendIncomeClassification' | 'SendExpensesClassification' | 'RequestMyIncome' | 'RequestMyExpenses'
  | 'RequestVatInfo' | 'RequestE3Info' | 'GetDeliveryNoteStatus';

export function endpointUrl(environment: MyDataEnvironment, endpoint: MyDataEndpoint): URL {
  if (environment !== 'test' && environment !== 'production') throw new RangeError('Unknown myDATA environment');
  const base = environment === 'production' ? 'https://mydatapi.aade.gr/myDATA/' : 'https://mydataapidev.aade.gr/';
  return new URL(endpoint, base);
}
