import { normalizeIBAN } from '../validators/iban';
import { checkDigits } from '../validators/mod97';
import { normalizeRFPaymentCode } from '../validators/reference';
import { cents, money } from '../finance/decimal';

export { formatRFPaymentCode, generateRFPaymentCode, normalizeRFPaymentCode, validateRFPaymentCode } from '../validators/reference';

export interface GreekAccount {
  bankCode: string;
  branchCode: string;
  accountNumber: string;
}

export function parseGreekIBAN(value: string): GreekAccount {
  const iban = normalizeIBAN(value);
  if (!iban.startsWith('GR')) throw new RangeError('Expected a Greek IBAN');
  return { bankCode: iban.slice(4, 7), branchCode: iban.slice(7, 11), accountNumber: iban.slice(11) };
}

export function createGreekIBAN({ bankCode, branchCode, accountNumber }: GreekAccount): string {
  if (![bankCode, branchCode, accountNumber].every(part => typeof part === 'string') ||
      !/^\d{3}$/.test(bankCode) || !/^\d{4}$/.test(branchCode) || !/^[a-zA-Z0-9]{16}$/.test(accountNumber)) {
    throw new RangeError('Invalid Greek account components');
  }
  const body = bankCode + branchCode + accountNumber.toUpperCase();
  return 'GR' + checkDigits('GR', body) + body;
}

export interface GreekBank {
  bankCode: string;
  name: string;
  bic: string;
}

export function getBankByIBAN(value: string, banks: readonly GreekBank[]): GreekBank | undefined {
  const { bankCode } = parseGreekIBAN(value);
  const matches = banks.filter(bank => bank.bankCode === bankCode);
  if (matches.length > 1) throw new RangeError('Ambiguous bank code');
  return matches[0];
}

export interface Payment {
  amount: string;
  reference: string;
}

export function validatePaymentAmount(value: string): boolean {
  return typeof value === 'string' && /^\d{1,9}(?:\.\d{1,2})?$/.test(value) && cents(value) > 0n;
}

export function matchesPayment(expected: Payment, received: Payment): boolean {
  return validatePaymentAmount(expected.amount) && validatePaymentAmount(received.amount) &&
    cents(expected.amount) === cents(received.amount) &&
    normalizeRFPaymentCode(expected.reference) === normalizeRFPaymentCode(received.reference);
}

export interface SEPAInstruction {
  beneficiary: string;
  iban: string;
  bic?: string;
  amount: string;
  reference?: string;
  message?: string;
}

function paymentText(value: string, limit: number): string {
  if (typeof value !== 'string' || !value.trim() || /\p{Cc}|\p{Cs}/u.test(value) || [...value].length > limit) {
    throw new RangeError('Invalid payment text');
  }
  return value;
}

export function createEPCPayload(payment: SEPAInstruction): string {
  const iban = normalizeIBAN(payment.iban);
  if (!iban.startsWith('GR')) throw new RangeError('Only Greek beneficiary accounts are supported');
  if (payment.reference !== undefined && payment.message !== undefined) throw new RangeError('Choose one remittance field');
  if (!validatePaymentAmount(payment.amount)) throw new RangeError('Invalid payment amount');
  const bic = payment.bic ?? '';
  if (payment.bic !== undefined && !/^[A-Z0-9]{4}GR[A-Z0-9]{2}(?:[A-Z0-9]{3})?$/.test(bic)) throw new RangeError('Invalid Greek BIC');
  const fields = ['BCD', '002', '1', 'SCT', bic, paymentText(payment.beneficiary, 70), iban, 'EUR' + money(cents(payment.amount))];
  if (payment.reference !== undefined) fields.push('', normalizeRFPaymentCode(payment.reference));
  if (payment.message !== undefined) fields.push('', '', paymentText(payment.message, 140));
  const payload = fields.join('\n');
  if (new TextEncoder().encode(payload).length > 331) throw new RangeError('EPC payload exceeds 331 bytes');
  return payload;
}
