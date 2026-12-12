export type MyDataEnvironment = 'test' | 'production';
export interface MyDataOptions {
  userId: string;
  subscriptionKey: string;
  environment?: MyDataEnvironment;
  signal?: AbortSignal;
  timeoutMs?: number;
  maxResponseBytes?: number;
  fetch?: typeof globalThis.fetch;
}
export interface XmlElement {
  name: string;
  attributes?: Readonly<Record<string, string>>;
  children?: readonly (XmlElement | string)[];
}
export type XmlValue = string | XmlObject | XmlValue[];
export interface XmlObject {
  [name: string]: XmlValue | undefined;
}
export interface MyDataQuery {
  mark: string;
  dateFrom?: string;
  dateTo?: string;
  entityVatNumber?: string;
  receiverVatNumber?: string;
  invType?: string;
  maxMark?: string;
  nextPartitionKey?: string;
  nextRowKey?: string;
}
export interface MyDataBusinessError {
  code: string;
  message: string;
}
export interface MyDataSubmission {
  index?: string;
  statusCode: string;
  invoiceUid?: string;
  invoiceMark?: string;
  classificationMark?: string;
  cancellationMark?: string;
  paymentMethodMark?: string;
  authenticationCode?: string;
  qrUrl?: string;
  errors: MyDataBusinessError[];
}
export interface MyDataSubmissionResult {
  responses: MyDataSubmission[];
  allSuccessful: boolean;
}
export interface ContinuationToken {
  nextPartitionKey: string;
  nextRowKey: string;
}
export interface MyDataDocuments {
  continuationToken?: ContinuationToken;
  invoices: XmlObject[];
  cancellations: XmlObject[];
  incomeClassifications: XmlObject[];
  expenseClassifications: XmlObject[];
  paymentMethods: XmlObject[];
  document: XmlObject;
}

export interface MyDataReportQuery {
  dateFrom: string;
  dateTo: string;
  entityVatNumber?: string;
  nextPartitionKey?: string;
  nextRowKey?: string;
}

export interface MyDataBookQuery extends MyDataReportQuery {
  counterVatNumber?: string;
  invType?: string;
}

export interface MyDataTaxQuery extends MyDataReportQuery {
  groupedPerDay?: boolean;
}

export type DeliveryNoteQuery =
  | { mark: string; issuerVatNumber?: string; qrUrl?: never }
  | { qrUrl: string; mark?: never; issuerVatNumber?: never };
