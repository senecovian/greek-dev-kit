import { cents } from '../finance/decimal';
import { MyDataError } from './errors';
import { documents, invoiceNamespace, incomeNamespace, expenseNamespace } from './schema';
import type { Fields, MyDataInvoice, MyDataPayment } from './schema';
import { readXml, serializeXml } from './serializer';
import type { XmlElement } from './types';

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function invalid(field: string): never {
  throw new MyDataError('xml', 'Invalid myDATA field: ' + field);
}

export function elements(value: unknown, fields: Fields, prefix = ''): XmlElement[] {
  if (!record(value) || Object.keys(value).some(key => !Object.hasOwn(fields, key))) {
    throw new TypeError('Expected a myDATA record with known fields');
  }
  checkChoice(fields, new Set(Object.keys(value).filter(key => value[key] !== undefined)));
  const children: XmlElement[] = [];
  for (const [name, field] of Object.entries(fields)) {
    const input = value[name];
    if (input === undefined && field.optional) continue;
    const items: unknown = field.multiple ? input : [input];
    if (!Array.isArray(items) || !items.length) invalid(name);
    const childPrefix = field.childNamespace === incomeNamespace ? 'icls:' :
      field.childNamespace === expenseNamespace ? 'ecls:' : field.childNamespace === invoiceNamespace ? 'inv:' : prefix;
    for (const item of items) {
      if (typeof field.content === 'function') {
        if (typeof item !== 'string' || !field.content(item)) invalid(name);
        children.push({ name: prefix + name, children: [item] });
      } else {
        children.push({ name: prefix + name, children: elements(item, field.content, childPrefix) });
      }
    }
  }
  return children;
}

export function invoicesDocument(invoices: readonly MyDataInvoice[]): XmlElement {
  return {
    name: 'InvoicesDoc',
    attributes: { xmlns: invoiceNamespace, 'xmlns:icls': incomeNamespace, 'xmlns:ecls': expenseNamespace },
    children: elements({ invoice: invoices }, documents.InvoicesDoc.fields)
  };
}

export function paymentMethodsDocument(entries: readonly MyDataPayment[]): XmlElement {
  const { fields, namespace } = documents.PaymentMethodsDoc;
  const paymentMethods = entries.map(({ totalGrossValue, ...entry }) => {
    if (typeof totalGrossValue !== 'string' || !/^\d+(?:\.\d{1,2})?$/.test(totalGrossValue)) invalid('totalGrossValue');
    if (!Array.isArray(entry.paymentMethodDetails) || !entry.paymentMethodDetails.some(detail => detail.type === '7')) invalid('paymentMethodDetails');
    const total = entry.paymentMethodDetails.reduce((sum, detail) => sum + cents(detail.amount), 0n);
    if (total !== cents(totalGrossValue)) invalid('totalGrossValue');
    return entry;
  });
  return {
    name: 'PaymentMethodsDoc', attributes: { xmlns: namespace, 'xmlns:inv': invoiceNamespace },
    children: elements({ paymentMethods }, fields)
  };
}

function readElement(node: unknown, inherited: ReadonlyMap<string, string>) {
  if (!record(node)) invalid('element');
  const keys = Object.keys(node).filter(key => key !== ':@');
  const tag = keys[0];
  if (keys.length !== 1 || !Array.isArray(node[tag])) invalid('element');
  const namespaces = new Map(inherited);
  const attrs = node[':@'] ?? {};
  if (!record(attrs)) invalid('attributes');
  for (const [key, value] of Object.entries(attrs)) {
    if (typeof value !== 'string') invalid('attribute');
    if (key === '@_xmlns') namespaces.set('', value);
    else if (key.startsWith('@_xmlns:')) namespaces.set(key.slice(8), value);
    else if (key !== '@_xsi:schemaLocation') invalid('attribute');
  }
  if (Object.hasOwn(attrs, '@_xsi:schemaLocation') && namespaces.get('xsi') !== 'http://www.w3.org/2001/XMLSchema-instance') {
    invalid('schemaLocation');
  }
  const separator = tag.indexOf(':');
  const prefix = separator < 0 ? '' : tag.slice(0, separator);
  const children: unknown[] = node[tag];
  return { name: tag.slice(separator + 1), namespace: namespaces.get(prefix), namespaces, children };
}

type Element = ReturnType<typeof readElement>;

function checkFields(parent: Element, fields: Fields, namespace: string): void {
  const names = Object.keys(fields);
  const seen = new Set<string>();
  let position = -1;
  for (const node of parent.children) {
    if (record(node) && typeof node['#text'] === 'string' && !node['#text'].trim()) continue;
    const child = readElement(node, parent.namespaces);
    const index = names.indexOf(child.name);
    if (index < 0) invalid(parent.name);
    if (child.namespace !== namespace || index < position) invalid(child.name);
    const field = fields[child.name];
    if (seen.has(child.name) && !field.multiple) invalid(child.name);
    position = index;
    seen.add(child.name);
    if (typeof field.content === 'function') {
      let value = '';
      for (const part of child.children) {
        if (!record(part) || typeof part['#text'] !== 'string') invalid(child.name);
        value += part['#text'];
      }
      if (!field.content(value)) invalid(child.name);
    } else {
      checkFields(child, field.content, field.childNamespace ?? namespace);
    }
  }
  for (const name of names) {
    if (!fields[name].optional && !seen.has(name)) invalid(name);
  }
  checkChoice(fields, seen);
}

function checkChoice(fields: Fields, seen: ReadonlySet<string>): void {
  if (Object.hasOwn(fields, 'transactionMode')) {
    const details = seen.has('invoicesIncomeClassificationDetails') || seen.has('invoicesExpensesClassificationDetails');
    if (seen.has('transactionMode') === details) invalid('transactionMode');
  }
}

function isDocument(name: string): name is keyof typeof documents {
  return Object.hasOwn(documents, name);
}

export function checkedDocument(input: string | XmlElement, expectedRoot?: keyof typeof documents): string {
  const xml = typeof input === 'string' ? input : serializeXml(input);
  const parsed = readXml(xml, true);
  if (!Array.isArray(parsed) || parsed.length !== 1) invalid('root');
  const root = readElement(parsed[0], new Map());
  if (!isDocument(root.name) || (expectedRoot && root.name !== expectedRoot)) invalid('root');
  const schema = documents[root.name];
  if (root.namespace !== schema.namespace) invalid('namespace');
  checkFields(root, schema.fields, schema.namespace);
  return xml;
}

export function serializeMyDataDocument(input: string | XmlElement): string {
  return checkedDocument(input);
}
