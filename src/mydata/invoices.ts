import { MyDataError } from './errors';
import { validMark } from './schema';
import { object, objects, textValue } from './serializer';
import type { MyDataDocuments, MyDataSubmissionResult, XmlObject, XmlValue } from './types';

function responseMark(value: XmlValue | undefined): string | undefined {
  if (value === undefined) return undefined;
  if (typeof value !== 'string' || !validMark(value)) throw new MyDataError('xml', 'Invalid response MARK');
  return value;
}

export function parseSubmission(document: XmlObject): MyDataSubmissionResult {
  if (!Object.hasOwn(document, 'ResponseDoc')) throw new MyDataError('xml', 'Expected ResponseDoc');
  const responses = objects(object(document.ResponseDoc).response).map(item => {
    const statusCode = textValue(item.statusCode);
    if (!statusCode) throw new MyDataError('xml', 'Missing submission status');
    const errors = objects(object(item.errors).error).map(error => {
      const code = textValue(error.code);
      const message = textValue(error.message);
      if (!code || !message) throw new MyDataError('xml', 'Incomplete submission error');
      return { code, message };
    });
    if (item.errors !== undefined && !errors.length) throw new MyDataError('xml', 'Empty submission errors');
    return {
      index: textValue(item.index), statusCode, invoiceUid: textValue(item.invoiceUid),
      invoiceMark: responseMark(item.invoiceMark), classificationMark: responseMark(item.classificationMark),
      cancellationMark: responseMark(item.cancellationMark), authenticationCode: textValue(item.authenticationCode),
      paymentMethodMark: responseMark(item.paymentMethodMark), qrUrl: textValue(item.qrUrl), errors
    };
  });
  if (!responses.length) throw new MyDataError('xml', 'Empty submission response');
  return { responses, allSuccessful: responses.every(response => response.statusCode === 'Success' && !response.errors.length) };
}

export function parseDocuments(document: XmlObject): MyDataDocuments {
  if (!Object.hasOwn(document, 'RequestedDoc')) throw new MyDataError('xml', 'Expected RequestedDoc');
  const root = object(document.RequestedDoc);
  const token = object(root.continuationToken);
  const nextPartitionKey = textValue(token.nextPartitionKey);
  const nextRowKey = textValue(token.nextRowKey);
  if (root.continuationToken !== undefined && (!nextPartitionKey || !nextRowKey)) {
    throw new MyDataError('xml', 'Incomplete continuation token');
  }
  return {
    continuationToken: nextPartitionKey !== undefined && nextRowKey !== undefined ? { nextPartitionKey, nextRowKey } : undefined,
    invoices: objects(object(root.invoicesDoc).invoice),
    cancellations: objects(object(root.cancelledInvoicesDoc).cancelledInvoice),
    incomeClassifications: objects(object(root.incomeClassificationsDoc).incomeInvoiceClassification),
    expenseClassifications: objects(object(root.expensesClassificationsDoc).expensesInvoiceClassification),
    paymentMethods: objects(object(root.paymentMethodsDoc).paymentMethods),
    document: root
  };
}
