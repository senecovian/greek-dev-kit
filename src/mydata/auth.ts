export function authHeaders(userId: string, subscriptionKey: string): Headers {
  if (!userId.trim() || !subscriptionKey.trim() || /[\r\n]/u.test(userId + subscriptionKey)) {
    throw new TypeError('Valid AADE credentials are required');
  }
  return new Headers({
    'aade-user-id': userId,
    'ocp-apim-subscription-key': subscriptionKey,
    'Accept': 'application/xml'
  });
}
