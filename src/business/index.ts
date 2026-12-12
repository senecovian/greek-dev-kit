import { normalizeGreek } from '../text/normalize';
import { normalizeAFM } from '../validators/afm';

export { validateGEMI, formatGEMI } from '../validators/documents';

const forms = ['ΑΕ', 'ΟΕ', 'ΕΕ', 'ΕΠΕ', 'ΙΚΕ'] as const;
export type LegalForm = typeof forms[number];

export function getLegalForm(name: string): LegalForm | undefined {
  const suffix = /(?:^|\s)((?:[Α-Ω]\.?\s*){2,3})$/u.exec(name.trim().toUpperCase());
  return forms.find(form => form === suffix?.[1].replace(/[.\s]/g, ''));
}

export function normalizeCompanyName(name: string): string {
  const form = getLegalForm(name);
  if (!form) return normalizeGreek(name);
  const base = name.trim().replace(/(?:^|\s)(?:[Α-Ωα-ω]\.?\s*){2,3}$/u, '');
  return (normalizeGreek(base) + ' ' + form).trim();
}

export function equalsCompanyName(a: string, b: string): boolean {
  return normalizeCompanyName(a) === normalizeCompanyName(b);
}

export function formatGreekVATNumber(afm: string): string {
  return 'EL' + normalizeAFM(afm);
}

export interface BusinessCode {
  code: string;
  description: string;
}

export function lookupKAD(code: string, activities: readonly BusinessCode[]): BusinessCode | undefined {
  return activities.find(activity => activity.code === code);
}

export function validateKAD(code: string, activities: readonly BusinessCode[]): boolean {
  return !!code && !!lookupKAD(code, activities);
}

export function lookupDOY(code: string, offices: readonly BusinessCode[]): BusinessCode | undefined {
  return offices.find(office => office.code === code);
}
