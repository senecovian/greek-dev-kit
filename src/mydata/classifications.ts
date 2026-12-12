import { elements } from './documents';
import { documents } from './schema';
import type { MyDataExpenseClassification, MyDataIncomeClassification } from './schema';
import type { XmlElement } from './types';

function xmlEntry(entry: XmlElement | MyDataIncomeClassification | MyDataExpenseClassification): entry is XmlElement {
  return 'name' in entry;
}

export function incomeClassificationDocument(entries: readonly XmlElement[] | readonly MyDataIncomeClassification[]): XmlElement {
  const { namespace, fields } = documents.IncomeClassificationsDoc;
  const children = entries.every(xmlEntry) ? entries : elements({ incomeInvoiceClassification: entries }, fields);
  if (!children.length || children.some(child => child.name !== 'incomeInvoiceClassification')) throw new TypeError('Income classification entries are required');
  return { name: 'IncomeClassificationsDoc', attributes: { xmlns: namespace }, children };
}

export function expenseClassificationDocument(entries: readonly XmlElement[] | readonly MyDataExpenseClassification[]): XmlElement {
  const { namespace, fields } = documents.ExpensesClassificationsDoc;
  const children = entries.every(xmlEntry) ? entries : elements({ expensesInvoiceClassification: entries }, fields);
  if (!children.length || children.some(child => child.name !== 'expensesInvoiceClassification')) throw new TypeError('Expense classification entries are required');
  return { name: 'ExpensesClassificationsDoc', attributes: { xmlns: namespace }, children };
}
