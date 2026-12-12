export type MyDataErrorKind = 'aborted' | 'http' | 'rate-limit' | 'timeout' | 'network' | 'xml' | 'response-too-large';

export class MyDataError extends Error {
  constructor(
    public readonly kind: MyDataErrorKind,
    message: string,
    public readonly status?: number,
    public readonly retryAfter?: string
  ) {
    super(message);
    this.name = 'MyDataError';
  }
}
