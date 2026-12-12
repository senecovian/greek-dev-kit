import { MyDataError } from './errors';
import { object, objects, textValue } from './serializer';
import type { MyDataDocuments, MyDataSubmissionResult, XmlObject } from './types';

export function parseSubmission(document: XmlObject): MyDataSubmissionResult {
  if (!Object.hasOwn(document, 'ResponseDoc')) throw new MyDataError('xml', 'Expected ResponseDoc');
  const responses = objects(object(document.ResponseDoc).response).map(item => {
    const statusCode = textValue(item.statusCode);
    if (!statusCode) throw new MyDataError('xml', 'Missing submission status');
    return {
      index: textValue(item.index), statusCode, invoiceUid: textValue(item.invoiceUid),
      invoiceMark: textValue(item.invoiceMark), classificationMark: textValue(item.classificationMark),
      cancellationMark: textValue(item.cancellationMark), authenticationCode: textValue(item.authenticationCode),
      qrUrl: textValue(item.qrUrl),
      errors: objects(object(item.errors).error).map(error => ({
        code: textValue(error.code) ?? '', message: textValue(error.message) ?? ''
      }))
    };
  });
  if (!responses.length) throw new MyDataError('xml', 'Empty submission response');
  return { responses, allSuccessful: responses.every(response => response.statusCode === 'Success') };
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
