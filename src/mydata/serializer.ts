import { XMLParser, XMLValidator } from 'fast-xml-parser';
import { MyDataError } from './errors';
import type { XmlElement, XmlObject, XmlValue } from './types';

const namePattern = /^(?:[A-Za-z_][\w.-]*:)?[A-Za-z_][\w.-]*$/u;

function escapeXml(value: string): string {
  for (const character of value) {
    const code = character.codePointAt(0);
    if (code === undefined ||
        (code !== 0x9 && code !== 0xA && code !== 0xD &&
         !(code >= 0x20 && code <= 0xD7FF) &&
         !(code >= 0xE000 && code <= 0xFFFD) &&
         !(code >= 0x10000 && code <= 0x10FFFF))) {
      throw new TypeError('Invalid XML character');
    }
  }
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}

function render(element: XmlElement, depth = 0): string {
  if (depth > 100 || !namePattern.test(element.name)) throw new TypeError('Invalid XML element');
  const attrs = Object.entries(element.attributes ?? {}).map(([key, value]) => {
    if (!namePattern.test(key)) throw new TypeError('Invalid XML attribute');
    return ' ' + key + '="' + escapeXml(value) + '"';
  }).join('');
  const content = (element.children ?? []).map(child => typeof child === 'string' ? escapeXml(child) : render(child, depth + 1)).join('');
  return '<' + element.name + attrs + '>' + content + '</' + element.name + '>';
}

export function serializeXml(element: XmlElement): string {
  return '<?xml version="1.0" encoding="UTF-8"?>' + render(element);
}

export function parseXml(xml: string): XmlObject {
  if (/<!\s*(DOCTYPE|ENTITY)\b/i.test(xml) || XMLValidator.validate(xml) !== true) {
    throw new MyDataError('xml', 'Invalid or unsupported XML document');
  }
  try {
    const parser = new XMLParser({
      ignoreAttributes: false,
      removeNSPrefix: true,
      parseTagValue: false,
      parseAttributeValue: false,
      trimValues: true,
      ignoreDeclaration: true,
      processEntities: false
    });
    const parsed: unknown = parser.parse(xml);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error();
    return parsed as XmlObject;
  } catch {
    throw new MyDataError('xml', 'Unable to parse XML document');
  }
}

export function object(value: XmlValue | undefined): XmlObject {
  if (value === '' || value === undefined) return {};
  if (typeof value !== 'object' || Array.isArray(value)) throw new MyDataError('xml', 'Unexpected XML structure');
  return value;
}

export function objects(value: XmlValue | undefined): XmlObject[] {
  if (value === undefined || value === '') return [];
  return (Array.isArray(value) ? value : [value]).map(object);
}

export function textValue(value: XmlValue | undefined): string | undefined {
  return typeof value === 'string' ? value : undefined;
}

export function checkedDocument(input: string | XmlElement, expectedRoot: string): string {
  const xml = typeof input === 'string' ? input : serializeXml(input);
  const parsed = parseXml(xml);
  if (!Object.hasOwn(parsed, expectedRoot) || Object.keys(parsed).length !== 1) throw new MyDataError('xml', 'Unexpected document root');
  return xml;
}
