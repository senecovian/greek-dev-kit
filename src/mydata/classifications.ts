import type { XmlElement } from './types';

export function incomeClassificationDocument(children: readonly XmlElement[]): XmlElement {
  if (!children.length || children.some(child => child.name !== 'incomeInvoiceClassification')) throw new TypeError('Income classification entries are required');
  return { name: 'IncomeClassificationsDoc', attributes: { xmlns: 'https://www.aade.gr/myDATA/incomeClassificaton/v1.0' }, children };
}

export function expenseClassificationDocument(children: readonly XmlElement[]): XmlElement {
  if (!children.length || children.some(child => child.name !== 'expensesInvoiceClassification')) throw new TypeError('Expense classification entries are required');
  return { name: 'ExpensesClassificationsDoc', attributes: { xmlns: 'https://www.aade.gr/myDATA/expensesClassificaton/v1.0' }, children };
}
