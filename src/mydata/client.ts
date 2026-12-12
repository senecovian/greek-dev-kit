import { readLimited } from '../http';
import { authHeaders } from './auth';
import { parseDate } from '../calendar/dates';
import type { MyDataPayment } from './schema';
import { validMark } from './schema';
import { endpointUrl } from './endpoints';
import type { MyDataEndpoint } from './endpoints';
import { MyDataError } from './errors';
import { parseDocuments, parseSubmission } from './invoices';
import { checkedDocument, paymentMethodsDocument } from './documents';
import { object, objects, parseXml, textValue } from './serializer';
import type { MyDataReportQuery, MyDataBookQuery, MyDataTaxQuery, DeliveryNoteQuery } from './types';
import type { MyDataDocuments, MyDataEnvironment, MyDataOptions, MyDataQuery, MyDataSubmissionResult, XmlElement, XmlObject } from './types';

function markValue(value: string, allowZero = false): string {
  if (!validMark(value, allowZero)) throw new RangeError('Invalid MARK');
  return value;
}

function queryDate(value: string): Date {
  if (typeof value !== 'string') throw new RangeError('Expected DD/MM/YYYY');
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
  if (!match || match[3] === '0000') throw new RangeError('Expected DD/MM/YYYY');
  return parseDate(match[3] + '-' + match[2] + '-' + match[1]);
}

function continuation(query: Pick<MyDataQuery, 'nextPartitionKey' | 'nextRowKey'>) {
  const { nextPartitionKey, nextRowKey } = query;
  if (nextPartitionKey !== undefined || nextRowKey !== undefined) {
    if (typeof nextPartitionKey !== 'string' || !nextPartitionKey.trim() ||
        typeof nextRowKey !== 'string' || !nextRowKey.trim()) {
      throw new RangeError('Both continuation keys are required');
    }
  }
  return { nextPartitionKey, nextRowKey };
}

function reportParams(query: MyDataReportQuery) {
  const { dateFrom, dateTo, entityVatNumber } = query;
  if (queryDate(dateFrom) > queryDate(dateTo)) throw new RangeError('dateFrom must not follow dateTo');
  return { dateFrom, dateTo, entityVatNumber, ...continuation(query) };
}

function reportRoot(document: XmlObject, name: string): XmlObject {
  if (!Object.hasOwn(document, name)) throw new MyDataError('xml', 'Expected ' + name);
  return object(document[name]);
}

export class MyDataClient {
  readonly #headers: Headers;
  readonly #fetch: typeof globalThis.fetch;
  readonly #environment: MyDataEnvironment;
  readonly #signal?: AbortSignal;
  readonly #timeoutMs: number;
  readonly #maxResponseBytes: number;

  constructor(options: MyDataOptions) {
    if (typeof window !== 'undefined') throw new Error('myDATA is server-side only');
    this.#signal = options.signal;
    this.#headers = authHeaders(options.userId, options.subscriptionKey);
    this.#fetch = options.fetch ?? globalThis.fetch.bind(globalThis);
    this.#environment = options.environment ?? 'test';
    this.#timeoutMs = options.timeoutMs ?? 30000;
    this.#maxResponseBytes = options.maxResponseBytes ?? 16 * 1024 * 1024;
    if (!Number.isSafeInteger(this.#timeoutMs) || this.#timeoutMs < 1 || this.#timeoutMs > 2147483647 ||
        !Number.isSafeInteger(this.#maxResponseBytes) || this.#maxResponseBytes < 1) throw new RangeError('Invalid request limits');
    endpointUrl(this.#environment, 'RequestDocs');
  }

  async #request(endpoint: MyDataEndpoint, method: 'GET' | 'POST', query?: Record<string, string | undefined>, body?: string): Promise<XmlObject> {
    const url = endpointUrl(this.#environment, endpoint);
    for (const [key, value] of Object.entries(query ?? {})) {
      if (value !== undefined) url.searchParams.set(key, value);
    }
    const headers = new Headers(this.#headers);
    if (body !== undefined) headers.set('Content-Type', 'application/xml; charset=utf-8');
    const timeout = AbortSignal.timeout(this.#timeoutMs);
    const signal = this.#signal ? AbortSignal.any([this.#signal, timeout]) : timeout;
    try {
      signal.throwIfAborted();
      const response = await this.#fetch(url, { method, headers, body, signal, redirect: 'error', cache: 'no-store' });
      if (!response.ok) {
        if (response.body) await response.body.cancel().catch(() => undefined);
        throw new MyDataError(response.status === 429 ? 'rate-limit' : 'http', 'AADE request failed', response.status, response.headers.get('Retry-After') ?? undefined);
      }
      return parseXml(await readLimited(response, this.#maxResponseBytes, reason => reason === 'missing'
        ? new MyDataError('xml', 'Missing response body')
        : new MyDataError('response-too-large', 'AADE response exceeds configured size')));
    } catch (error) {
      if (error instanceof MyDataError) throw error;
      if (this.#signal?.aborted) throw new MyDataError('aborted', 'Request cancelled. Submission outcome may be unknown');
      if (signal.aborted) throw new MyDataError('timeout', 'AADE request timed out; submission outcome may be unknown');
      throw new MyDataError('network', 'AADE request failed; submission outcome may be unknown');
    }
  }

  async sendInvoices(document: string | XmlElement): Promise<MyDataSubmissionResult> {
    return parseSubmission(await this.#request('SendInvoices', 'POST', undefined, checkedDocument(document, 'InvoicesDoc')));
  }

  async sendPaymentsMethod(entries: readonly MyDataPayment[]): Promise<MyDataSubmissionResult> {
    const body = checkedDocument(paymentMethodsDocument(entries), 'PaymentMethodsDoc');
    return parseSubmission(await this.#request('SendPaymentsMethod', 'POST', undefined, body));
  }

  async sendIncomeClassification(document: string | XmlElement): Promise<MyDataSubmissionResult> {
    return parseSubmission(await this.#request('SendIncomeClassification', 'POST', undefined, checkedDocument(document, 'IncomeClassificationsDoc')));
  }

  async sendExpensesClassification(document: string | XmlElement): Promise<MyDataSubmissionResult> {
    return parseSubmission(await this.#request('SendExpensesClassification', 'POST', undefined, checkedDocument(document, 'ExpensesClassificationsDoc')));
  }

  async cancelInvoice(mark: string, entityVatNumber?: string): Promise<MyDataSubmissionResult> {
    return parseSubmission(await this.#request('CancelInvoice', 'POST', { mark: markValue(mark), entityVatNumber }));
  }

  async getDeliveryNoteStatus(query: DeliveryNoteQuery) {
    const { mark, issuerVatNumber, qrUrl } = query;
    if (qrUrl !== undefined) {
      if (mark !== undefined || issuerVatNumber !== undefined || typeof qrUrl !== 'string' || !URL.canParse(qrUrl) ||
          new URL(qrUrl).protocol !== 'https:') throw new RangeError('Expected only an HTTPS QR URL');
    } else {
      markValue(mark);
    }
    const result = await this.#request('GetDeliveryNoteStatus', 'GET', { mark, issuerVatNumber, qrUrl });
    const root = reportRoot(result, 'GetDeliveryNoteStatusResponse');
    const invoiceMark = textValue(root.invoiceMark);
    const status = textValue(root.status);
    const dispatchTimestamp = textValue(root.dispatchTimestamp);
    if (!invoiceMark || !validMark(invoiceMark) || (mark && BigInt(mark) !== BigInt(invoiceMark)) || !status || !dispatchTimestamp) {
      throw new MyDataError('xml', 'Invalid delivery note response');
    }
    return { invoiceMark, status, dispatchTimestamp, lifecycleHistory: objects(root.lifecycleHistory) };
  }

  async #book(endpoint: 'RequestMyIncome' | 'RequestMyExpenses', query: MyDataBookQuery): Promise<XmlObject> {
    const params = { ...reportParams(query), counterVatNumber: query.counterVatNumber, invType: query.invType };
    return reportRoot(await this.#request(endpoint, 'GET', params), 'RequestedBookInfo');
  }

  requestMyIncome(query: MyDataBookQuery): Promise<XmlObject> {
    return this.#book('RequestMyIncome', query);
  }

  requestMyExpenses(query: MyDataBookQuery): Promise<XmlObject> {
    return this.#book('RequestMyExpenses', query);
  }

  async #tax(endpoint: 'RequestVatInfo' | 'RequestE3Info', query: MyDataTaxQuery): Promise<XmlObject> {
    const params = reportParams(query);
    const grouped = query.groupedPerDay;
    if (grouped !== undefined && typeof grouped !== 'boolean') throw new RangeError('Expected a boolean grouping flag');
    if (grouped && params.nextPartitionKey) throw new RangeError('Grouped reports do not take continuation keys');
    const document = await this.#request(endpoint, 'GET', { ...params, GroupedPerDay: grouped?.toString() });
    return reportRoot(document, endpoint === 'RequestVatInfo' ? 'RequestedVatInfo' : 'RequestedE3Info');
  }

  requestVatInfo(query: MyDataTaxQuery): Promise<XmlObject> {
    return this.#tax('RequestVatInfo', query);
  }

  requestE3Info(query: MyDataTaxQuery): Promise<XmlObject> {
    return this.#tax('RequestE3Info', query);
  }

  async requestDocs(query: MyDataQuery): Promise<MyDataDocuments> {
    return this.#documents('RequestDocs', query);
  }

  async requestTransmittedDocs(query: MyDataQuery): Promise<MyDataDocuments> {
    return this.#documents('RequestTransmittedDocs', query);
  }

  iterateDocs(query: MyDataQuery): AsyncGenerator<MyDataDocuments> {
    return this.#pages('RequestDocs', { ...query });
  }

  iterateTransmittedDocs(query: MyDataQuery): AsyncGenerator<MyDataDocuments> {
    return this.#pages('RequestTransmittedDocs', { ...query });
  }

  async *#pages(endpoint: 'RequestDocs' | 'RequestTransmittedDocs', query: MyDataQuery): AsyncGenerator<MyDataDocuments> {
    const seen = new Set<string>();
    for (;;) {
      if (query.nextPartitionKey !== undefined) {
        const key = JSON.stringify([query.nextPartitionKey, query.nextRowKey]);
        if (seen.has(key)) throw new MyDataError('xml', 'Repeated continuation token');
        seen.add(key);
      }
      const page = await this.#documents(endpoint, query);
      const token = page.continuationToken;
      if (token) query = { ...query, ...token };
      yield page;
      if (!token) return;
    }
  }

  async #documents(endpoint: 'RequestDocs' | 'RequestTransmittedDocs', query: MyDataQuery): Promise<MyDataDocuments> {
    const from = query.dateFrom === undefined ? undefined : queryDate(query.dateFrom);
    const to = query.dateTo === undefined ? undefined : queryDate(query.dateTo);
    if (from && to && from > to) throw new RangeError('dateFrom must not follow dateTo');
    const { nextPartitionKey, nextRowKey } = continuation(query);
    const params = {
      mark: markValue(query.mark, true),
      maxMark: query.maxMark === undefined ? undefined : markValue(query.maxMark, true),
      dateFrom: query.dateFrom,
      dateTo: query.dateTo,
      entityVatNumber: query.entityVatNumber,
      receiverVatNumber: query.receiverVatNumber,
      invType: query.invType,
      nextPartitionKey,
      nextRowKey
    };
    return parseDocuments(await this.#request(endpoint, 'GET', params));
  }
}
