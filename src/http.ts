export async function readLimited(response: Response, maxBytes: number, error: (reason: 'missing' | 'limit') => Error): Promise<string> {
  const reader = response.body?.getReader();
  if (!reader) throw error('missing');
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
        throw error('limit');
      }
      result += decoder.decode(value, { stream: true });
    }
  } finally {
    reader.releaseLock();
  }
}
