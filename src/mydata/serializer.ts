import { XMLParser, XMLValidator } from 'fast-xml-parser';
import { MyDataError } from './errors';
import type { XmlElement, XmlObject, XmlValue } from './types';

const namePattern = /^(?:[A-Za-z_][\w.-]*:)?[A-Za-z_][\w.-]*$/u;

function checkCharacters(value: string): void {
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
}

function escapeXml(value: string): string {
  checkCharacters(value);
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

export function readXml(xml: string, ordered: boolean): unknown {
  try {
    checkCharacters(xml);
    if (/<!\s*(DOCTYPE|ENTITY)\b/i.test(xml) || XMLValidator.validate(xml) !== true) {
      throw new MyDataError('xml', 'Invalid or unsupported XML document');
    }
    const parser = new XMLParser({
      ignoreAttributes: false,
      preserveOrder: ordered,
      removeNSPrefix: !ordered,
      parseTagValue: false,
      parseAttributeValue: false,
      trimValues: !ordered,
      ignoreDeclaration: true,
      ignorePiTags: true,
      processEntities: ordered
    });
    return parser.parse(xml);
  } catch (error) {
    if (error instanceof MyDataError) throw error;
    throw new MyDataError('xml', 'Unable to parse XML document');
  }
}

function isXmlValue(value: unknown): value is XmlValue {
  if (typeof value === 'string') return true;
  return value !== null && typeof value === 'object' && Object.values(value).every(isXmlValue);
}

export function parseXml(xml: string): XmlObject {
  const parsed = readXml(xml, false);
  if (!isXmlValue(parsed) || typeof parsed === 'string' || Array.isArray(parsed) || Object.keys(parsed).length !== 1) {
    throw new MyDataError('xml', 'Expected one XML document root');
  }
  return parsed;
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
