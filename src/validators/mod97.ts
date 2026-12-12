export function mod97(value: string): number {
  let remainder = 0;
  for (const char of value) {
    const code = char.charCodeAt(0);
    remainder = code >= 65 ? (remainder * 100 + code - 55) % 97 : (remainder * 10 + code - 48) % 97;
  }
  return remainder;
}

export function checkDigits(prefix: string, body: string): string {
  return String(98 - mod97(body + prefix + '00')).padStart(2, '0');
}
