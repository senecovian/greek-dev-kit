import { authHeaders } from './auth';
import { parseDate } from '../calendar/dates';
import { validMark } from './schema';
import { endpointUrl } from './endpoints';
import type { MyDataEndpoint } from './endpoints';
import { MyDataError } from './errors';
import { parseDocuments, parseSubmission } from './invoices';
import { checkedDocument } from './documents';
import { parseXml } from './serializer';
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

async function readLimited(response: Response, maxBytes: number): Promise<string> {
  const reader = response.body?.getReader();
  if (!reader) throw new MyDataError('xml', 'Missing response body');
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let size = 0;
  let result = '';
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) return result + decoder.decode();
      size += value.byteLength;
      if (size > maxBytes) {
        await reader.cancel();
        throw new MyDataError('response-too-large', 'AADE response exceeds configured size');
      }
      result += decoder.decode(value, { stream: true });
    }
  } finally {
    reader.releaseLock();
  }
}

export class MyDataClient {
  readonly #headers: Headers;
  readonly #fetch: typeof globalThis.fetch;
  readonly #environment: MyDataEnvironment;
  readonly #timeoutMs: number;
  readonly #maxResponseBytes: number;

  constructor(options: MyDataOptions) {
    if (typeof window !== 'undefined') throw new Error('myDATA is server-side only');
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
    const signal = AbortSignal.timeout(this.#timeoutMs);
    try {
      const response = await this.#fetch(url, { method, headers, body, signal, redirect: 'error', cache: 'no-store' });
      if (!response.ok) {
        if (response.body) await response.body.cancel().catch(() => undefined);
        throw new MyDataError(response.status === 429 ? 'rate-limit' : 'http', 'AADE request failed', response.status, response.headers.get('Retry-After') ?? undefined);
      }
      return parseXml(await readLimited(response, this.#maxResponseBytes));
    } catch (error) {
      if (error instanceof MyDataError) throw error;
      if (signal.aborted) throw new MyDataError('timeout', 'AADE request timed out; submission outcome may be unknown');
      throw new MyDataError('network', 'AADE request failed; submission outcome may be unknown');
    }
  }

  async sendInvoices(document: string | XmlElement): Promise<MyDataSubmissionResult> {
    return parseSubmission(await this.#request('SendInvoices', 'POST', undefined, checkedDocument(document, 'InvoicesDoc')));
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
    const { nextPartitionKey, nextRowKey } = query;
    if (nextPartitionKey !== undefined || nextRowKey !== undefined) {
      if (typeof nextPartitionKey !== 'string' || !nextPartitionKey.trim() ||
          typeof nextRowKey !== 'string' || !nextRowKey.trim()) {
        throw new RangeError('Both continuation keys are required');
      }
    }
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
