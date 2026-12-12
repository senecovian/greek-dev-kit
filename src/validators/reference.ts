import { checkDigits } from './mod97';

export function generateRFPaymentCode(reference: string): string {
  if (!/^[a-zA-Z0-9]{1,21}$/.test(reference)) throw new RangeError('Expected 1 to 21 ASCII letters or digits');
  const body = reference.toUpperCase();
  return 'RF' + checkDigits('RF', body) + body;
}

export function validateRFPaymentCode(value: string): boolean {
  const compact = value.replace(/ /g, '');
  return /^[Rr][Ff]\d{2}[A-Za-z0-9]{1,21}$/.test(compact) && compact.toUpperCase() === generateRFPaymentCode(compact.slice(4));
}

export function normalizeRFPaymentCode(value: string): string {
  if (!validateRFPaymentCode(value)) throw new RangeError('Invalid RF reference');
  return value.replace(/ /g, '').toUpperCase();
}

export function formatRFPaymentCode(value: string): string {
  return normalizeRFPaymentCode(value).replace(/.{4}(?=.)/g, '$& ');
}
