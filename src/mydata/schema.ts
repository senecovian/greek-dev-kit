import { parseDate } from '../calendar/dates';

export const invoiceNamespace = 'http://www.aade.gr/myDATA/invoice/v1.0';
export const incomeNamespace = 'https://www.aade.gr/myDATA/incomeClassificaton/v1.0';
export const expenseNamespace = 'https://www.aade.gr/myDATA/expensesClassificaton/v1.0';

type Scalar = (value: string) => boolean;
type Content = Scalar | Fields;
export interface Fields {
  [name: string]: {
    content: Content;
    optional?: boolean;
    multiple?: boolean;
    childNamespace?: string;
  };
}

type ValueOf<T> = T extends Scalar ? string : T extends Fields ? Model<T> : never;
type FieldValue<T extends Fields[string]> = T extends { multiple: true }
  ? readonly ValueOf<T['content']>[]
  : ValueOf<T['content']>;
type Model<T extends Fields> = {
  [K in keyof T as T[K] extends { optional: true } ? never : K]: FieldValue<T[K]>;
} & {
  [K in keyof T as T[K] extends { optional: true } ? K : never]?: FieldValue<T[K]>;
};

function required<T extends Content>(content: T) {
  return { content };
}

function optional<T extends Content>(content: T) {
  return { content, optional: true } as const;
}

function multiple<T extends Content>(content: T) {
  return { content, multiple: true } as const;
}

function list<T extends Content>(content: T, childNamespace?: string) {
  return { content, multiple: true, optional: true, childNamespace } as const;
}

function integer(max = 2147483647, min = 1): Scalar {
  return value => /^[+-]?\d+$/.test(value) && Number(value) >= min && Number(value) <= max;
}

function text(max = Infinity): Scalar {
  return value => value.trim().length > 0 && [...value].length <= max;
}

function date(value: string): boolean {
  if (value.startsWith('0000')) return false;
  try {
    parseDate(value);
    return true;
  } catch (error) {
    if (error instanceof RangeError) return false;
    throw error;
  }
}

function amount(value: string): boolean {
  const match = /^\+?(\d+)(?:\.(\d{1,2})0*)?$/.exec(value);
  return !!match && match[1].replace(/^0+/, '').length + (match[2] ?? '').replace(/0+$/, '').length <= 15;
}

const flag: Scalar = value => /^(?:true|false|0|1)$/.test(value);
const positive: Scalar = value => /^\+?\d+(?:\.\d+)?$/.test(value) && /[1-9]/.test(value);
const country: Scalar = value => /^[A-Z]{2}$/.test(value);

export function validMark(value: string, allowZero = false): boolean {
  if (typeof value !== 'string' || !/^\d{1,19}$/.test(value)) return false;
  const number = BigInt(value);
  return (allowZero || number > 0n) && number <= 9223372036854775807n;
}

const mark: Scalar = validMark;
const byte = integer(127, -128);
const signedInt = integer(2147483647, -2147483648);
const invoiceTypes = new Set([
  '1.1', '1.2', '1.3', '1.4', '1.5', '1.6', '2.1', '2.2', '2.3', '2.4', '3.1', '3.2', '4',
  '5.1', '5.2', '6.1', '6.2', '7.1', '8.1', '8.2', '8.4', '8.5', '8.6', '9.1', '9.2', '9.3',
  '10.1', '10.2', '11.1', '11.2', '11.3', '11.4', '11.5', '12', '13.1', '13.2', '13.3', '13.4',
  '13.30', '13.31', '14.1', '14.2', '14.3', '14.4', '14.5', '14.30', '14.31', '15.1', '16.1',
  '17.1', '17.2', '17.3', '17.4', '17.5', '17.6'
]);

const address = {
  street: optional(text(150)), number: optional(text()), postalCode: required(text()), city: required(text(150))
};

const party = {
  vatNumber: required(text(30)), country: required(country), branch: required(signedInt),
  name: optional(text(200)), address: optional(address), documentIdNo: optional(text(100)),
  supplyAccountNo: optional(text(100)), countryDocumentId: optional(country)
};

const header = {
  series: required(text(50)), aa: required(text(50)), issueDate: required(date), invoiceType: required(value => invoiceTypes.has(value)),
  vatPaymentSuspension: optional(flag), currency: optional(value => /^[A-Z]{3}$/.test(value)),
  exchangeRate: optional(value => positive(value) && /^\+?\d+(?:\.\d{1,5}0*)?$/.test(value) && Number(value) <= 50000),
  correlatedInvoices: list(mark), selfPricing: optional(flag), dispatchDate: optional(date),
  dispatchTime: optional(value => /^(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?$/.test(value)),
  vehicleNumber: optional(text(150)), movePurpose: optional(integer(20)), fuelInvoice: optional(flag),
  specialInvoiceCategory: optional(integer(13)), invoiceVariationType: optional(integer(4)),
  otherCorrelatedEntities: list({ type: required(integer(6)), entityData: required(party) }),
  otherDeliveryNoteHeader: optional({
    loadingAddress: required(address), deliveryAddress: required(address),
    startShippingBranch: optional(signedInt), completeShippingBranch: optional(signedInt)
  }),
  isDeliveryNote: optional(flag), otherMovePurposeTitle: optional(text(150)), thirdPartyCollection: optional(flag),
  multipleConnectedMarks: list(mark), tableAA: optional(text(50)), totalCancelDeliveryOrders: optional(flag),
  reverseDeliveryNote: optional(flag), reverseDeliveryNotePurpose: optional(integer(5)), toWeigh: optional(flag),
  receivingNotePurpose: optional(integer(7)), otherReceivingNotePurposeTitle: optional(text(150)),
  nonObligatedRecipient: optional(flag), withoutDigitalTransportTracking: optional(flag)
};

const income = {
  classificationType: optional(text()),
  classificationCategory: required(value => /^category(?:1_(?:[1-9]|10|95)|3)$/.test(value)),
  amount: required(amount), id: optional(byte)
};

const expenses = {
  classificationType: optional(text()),
  classificationCategory: optional(value => /^category2_(?:[1-9]|1[0-4]|95)$/.test(value)),
  amount: required(amount), vatAmount: optional(amount), vatCategory: optional(integer(10)),
  vatExemptionCategory: optional(integer(31)), id: optional(byte)
};

const classifications = {
  incomeClassification: list(income, incomeNamespace),
  expensesClassification: list(expenses, expenseNamespace)
};

const row = {
  lineNumber: required(integer()), recType: optional(integer(7)),
  TaricNo: optional(value => [...value].length === 10), itemCode: optional(text(50)), itemDescr: optional(text(300)),
  fuelCode: optional(value => /^(?:1[0-5]|2[01]|3[0-8]|4[0-4]|50|6[01]|7[0-2]|999)$/.test(value)),
  quantity: optional(positive), measurementUnit: optional(integer(7)), invoiceDetailType: optional(integer(2)),
  netValue: required(amount), vatCategory: required(integer(10)), vatAmount: required(amount),
  vatExemptionCategory: optional(integer(31)),
  dienergia: optional({
    applicationId: required(text()), applicationDate: required(date), doy: optional(text(150)), shipId: required(text())
  }),
  discountOption: optional(flag), withheldAmount: optional(amount), withheldPercentCategory: optional(integer(18)),
  stampDutyAmount: optional(amount), stampDutyPercentCategory: optional(integer(4)), feesAmount: optional(amount),
  feesPercentCategory: optional(integer(22)), otherTaxesPercentCategory: optional(integer(30)),
  otherTaxesAmount: optional(amount), deductionsAmount: optional(amount), lineComments: optional(text(150)),
  ...classifications,
  quantity15: optional(positive), otherMeasurementUnitQuantity: optional(signedInt),
  otherMeasurementUnitTitle: optional(text(150)), notVAT195: optional(flag), movePurposeLine: optional(integer(20)),
  otherMovePurposeLineTitle: optional(text(150))
};

const summary = {
  totalNetValue: required(amount), totalVatAmount: required(amount), totalWithheldAmount: required(amount),
  totalFeesAmount: required(amount), totalStampDutyAmount: required(amount), totalOtherTaxesAmount: required(amount),
  totalDeductionsAmount: required(amount), totalGrossValue: required(amount), ...classifications
};

const payment = {
  type: required(integer(8)), amount: required(amount), paymentMethodInfo: optional(text()),
  tipAmount: optional(amount), transactionId: optional(text()), tid: optional(text(200)),
  ProvidersSignature: optional({
    SigningAuthor: required(text(20)), Signature: required(text()), EndToEndReferenceID: optional(text())
  }),
  ECRToken: optional({ SigningAuthor: required(text(15)), SessionNumber: required(value => [...value].length === 6) })
};

const taxes = {
  taxType: required(integer(5)), taxCategory: optional(integer()), underlyingValue: optional(amount),
  taxAmount: required(amount), id: optional(byte)
};

const invoice = {
  uid: optional(text()), mark: optional(mark), cancelledByMark: optional(mark), authenticationCode: optional(text()),
  transmissionFailure: optional(integer(4)), issuer: optional(party), counterpart: optional(party),
  invoiceHeader: required(header), paymentMethods: optional({ paymentMethodDetails: multiple(payment) }),
  invoiceDetails: multiple(row), taxesTotals: optional({ taxes: multiple(taxes) }), invoiceSummary: required(summary),
  qrCodeUrl: optional(text()), downloadingInvoiceUrl: optional(text()),
  packingsDeclarations: list({
    Packages: multiple({ packagingType: required(integer(6)), quantity: required(signedInt), otherPackagingTypeTitle: optional(text(150)) })
  }),
  invoiceDeliveryStatus: optional(integer(9))
};

const classification = {
  invoiceMark: required(mark), classificationMark: optional(mark), entityVatNumber: optional(text()),
  transactionMode: optional(integer(2))
};

const incomeEntry = {
  ...classification,
  invoicesIncomeClassificationDetails: list({ lineNumber: required(signedInt), incomeClassificationDetailData: multiple(income) })
};

const expenseEntry = {
  ...classification,
  invoicesExpensesClassificationDetails: list({ lineNumber: required(signedInt), expensesClassificationDetailData: multiple(expenses) }),
  classificationPostMode: optional(integer(1, 0))
};

const paymentEntry = {
  invoiceMark: required(mark), entityVatNumber: optional(text()),
  paymentMethodDetails: { ...multiple(payment), childNamespace: invoiceNamespace }
};

export type MyDataPayment = Model<typeof paymentEntry> & { totalGrossValue: string };

export const documents = {
  PaymentMethodsDoc: {
    namespace: 'https://www.aade.gr/myDATA/paymentMethod/v1.0',
    fields: { paymentMethods: multiple(paymentEntry) }
  },
  InvoicesDoc: { namespace: invoiceNamespace, fields: { invoice: multiple(invoice) } },
  IncomeClassificationsDoc: { namespace: incomeNamespace, fields: { incomeInvoiceClassification: multiple(incomeEntry) } },
  ExpensesClassificationsDoc: { namespace: expenseNamespace, fields: { expensesInvoiceClassification: multiple(expenseEntry) } }
};

export type MyDataInvoice = Model<typeof invoice>;
export type MyDataInvoiceHeader = Model<typeof header>;
export type MyDataInvoiceRow = Model<typeof row>;
export type MyDataInvoiceSummary = Model<typeof summary>;
export type MyDataParty = Model<typeof party>;
export type MyDataPaymentDetail = Model<typeof payment>;

type ClassificationEntry<T extends Fields, K extends keyof T> =
  Omit<Model<T>, 'transactionMode' | K> & (
    | ({ transactionMode: '1' | '2' } & { [P in K]?: never })
    | ({ transactionMode?: never } & { [P in K]: FieldValue<T[P]> })
  );

export type MyDataIncomeClassification = ClassificationEntry<typeof incomeEntry, 'invoicesIncomeClassificationDetails'>;
export type MyDataExpenseClassification = ClassificationEntry<typeof expenseEntry, 'invoicesExpensesClassificationDetails'>;
