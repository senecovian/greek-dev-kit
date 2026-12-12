# API reference

[Ελληνικά](/el/api) | **English**

## Validators

`greek-dev-kit/validators`

Pass identifiers as strings to keep leading zeros. The `validate*` functions return a boolean. They check structure and checksums where applicable. Issuance and ownership require separate verification.

| Function | Behavior |
| --- | --- |
| `validateAFM(value)` | Accepts a nine-digit AFM, optionally prefixed `EL`. |
| `normalizeAFM(value)` | Validates the AFM and returns all nine digits without `EL`. Throws `RangeError` for an invalid AFM. |
| `validateAMKA(value)` | Checks eleven digits, a possible `DDMMYY` date and Luhn checksum. |
| `validateIBAN(value)` | Checks registered country `BBAN` format and `MOD97-10`. |
| `validateGreekIBAN(value)` | Restricts validation to `GR`. |
| `normalizeIBAN(value)` | Removes whitespace, uppercases ASCII letters and validates the IBAN. Throws `RangeError` on failure. |
| `formatIBAN(value)` | Validates and returns groups of four. Throws `RangeError` on invalid input. |
| `validatePostalCode(value)` | Five ASCII digits with an optional space after the third digit. |
| `formatPostalCode(value)` | Inserts a space after the third digit and keeps leading zeros. Throws `RangeError` for invalid input. |

### Phone numbers

Use ten digits with an optional `+30` or `0030` prefix. A single space or hyphen may separate digits.

| Function | Behavior |
| --- | --- |
| `validateGreekPhone(value)` | Checks the length and prefixes listed below. |
| `getGreekPhoneType(value)` | Returns `geographic`, `mobile`, `personal`, `freephone`, `shared-cost` or `undefined`. |
| `normalizeGreekPhone(value)` | Returns `+30` followed by ten digits. |
| `formatGreekPhone(value)` | Adds `+30` and groups the digits in blocks of 3, 3 and 4. |

Supported prefixes are `2` (geographic), `70` (personal), `800` (freephone), `801` (shared cost) and `685` to `689`, `690`, `691`, `693` to `695` and `697` to `699` (mobile). Normalizing or formatting an unsupported number throws `RangeError`.

### Passports, licence plates and GEMI

| Function | Behavior |
| --- | --- |
| `validateGreekPassport(value)` | Two uppercase Latin letters and seven digits. |
| `validateGreekLicensePlate(value)` | Three uppercase letters shared by both alphabets, all Greek or all Latin, an optional hyphen and a number from 1000 to 9999. Excludes special plates. Does not check registration areas. |
| `validateGEMI(value)` | Checks for twelve digits. |
| `formatGEMI(value)` | Adds `ELGEMI` or throws `RangeError` for an invalid number. |

## Text

`greek-dev-kit/text`

| Function | Behavior |
| --- | --- |
| `toGreeklish(value, mode?)` | Choose `standard` (default, an approximation of ELOT 743) or `informal`. |
| `fromGreeklish(value)` | Converts Greeklish to a possible Greek spelling. The original spelling may differ. |
| `removeAccents(value)` | Unicode decomposition and removal of combining marks, including diaeresis. |
| `normalizeGreek(value)` | Accent removal, lowercase, final-sigma folding and whitespace normalization. |
| `containsGreek(value)` | `true` when at least one Greek-script character is present. |
| `isGreek(value)` | `true` when Greek script is present and all letters are Greek. |

```ts
import { normalizeGreek, toGreeklish } from 'greek-dev-kit/text';

const key = normalizeGreek('Θεσσαλονίκης');
const city = toGreeklish('Θεσσαλονίκη');
```

`key` is `'θεσσαλονικησ'` because `normalizeGreek` maps `ς` to `σ`. `city` is `'Thessaloniki'`. Uppercase `ΘΕΣΣΑΛΟΝΙΚΗ` gives `THESSALONIKI`.

In `standard` mode, `μπ` becomes `b` at either end of a word and `mp` in the middle. For example, `κλαμπ` becomes `klab`. In `αυ`, `ευ`, `ηυ` and `ου`, an accent on the first vowel or a diaeresis on the second makes the letters transliterate separately. `toGreeklish` preserves the original Unicode representation of non-Greek text.

### Writing and searching

- `toGreekUpperCase`, `toGreekLowerCase` and `toGreekTitleCase` change Greek runs only. `getGreekInitials` takes the first letter of each word.
- `compareGreek(a, b, options?)` and `sortGreek(values, options?)` use Greek collation. Sorting returns a copy. `equalsGreek` defaults to base `sensitivity`, ignoring case and accents. Options include `sensitivity`, `numeric` and `ignorePunctuation`.
- `sanitizeGreekText` normalizes whitespace and curly quotes. `detectMixedAlphabet` returns words with both Greek and Latin letters. `slugifyGreek` produces lowercase ASCII slugs.
- `convertKeyboardLayout('kalhm;era')` returns `καλημέρα`. Use `'en'` as the second argument to reverse the mapping. It handles letter keys, tonos and diaeresis on a Greek QWERTY layout. Punctuation can be ambiguous.
- `numberToGreekWords(value, gender?)` spells integers with up to 12 digits. Gender is `neuter` by default, with `masculine` and `feminine` also available. `formatGreekOrdinal(1, 'feminine')` returns `1η`. Ordinals default to masculine.

## Finance

`greek-dev-kit/finance`

For VAT, pass a decimal string such as `'19.99'` or a finite number. Use strings to preserve precision. Enter rates as percentages (`24` for 24%). Negative amounts are allowed for adjustments.

Calculations use `BigInt`. Each line rounds the input amount to cents, then rounds the tax to cents. Half cents round away from zero. Results are decimal strings.

VAT calculations accept up to 100 digits per value with a decimal point as the separator. Exponent notation, invalid decimals and negative rates raise `RangeError`.

| Function | Behavior |
| --- | --- |
| `calculateVAT(net, rate?)` | Returns `{ net, vat, gross, rate }`. Defaults to 24%. |
| `calculateVATTotals(lines)` | Accepts an iterable of `{ net, rate }` pairs. Rounds each line as in `calculateVAT` and returns `net`, `vat` and `gross` totals as decimal strings. Empty input gives `'0.00'` for each total. |
| `calculateVATByRate(lines)` | Returns a `VATBreakdown` array in order of first appearance. Equivalent rates such as 24 and `"24.00"` share one group with `rate: '24'`. Empty input returns `[]`. |
| `addVAT(net, rate?)` | Returns gross amount as a decimal string. |
| `removeVAT(gross, rate?)` | Returns the breakdown with net calculated from gross. |
| `getVATRates(region?, effectiveDate?)` | Returns the rate snapshot for `mainland` or `eligible-island`, for dates 2026-01-01 through 2026-12-12. |
| `formatCurrency(amount, currency?, locale?)` | Accepts a number, `bigint` or plain decimal string. `Intl.NumberFormat` applies the currency’s display precision. Defaults to `EUR` and `el-GR`. |

```ts
import { calculateVATTotals } from 'greek-dev-kit/finance';

const totals = calculateVATTotals([
  { net: '10.00', rate: 24 },
  { net: '5.00', rate: 13 }
]);
```

Here `calculateVATTotals` returns `{ net: '15.00', vat: '3.05', gross: '18.05' }`.

`calculateVATByRate` sums the rounded line amounts. Pass `gross` directly to `formatCurrency` to retain precision on runtimes that support exact decimal string formatting in `Intl.NumberFormat` (ECMA-402).

`getVATRates()` defaults to `getVATRates('mainland', '2026-01-01')`. Select `'eligible-island'` only after checking eligibility. Your application handles exemptions, special categories and invoice-level rounding.

### Amounts and invoices

`parseGreekNumber('1.234,56')` returns `'1234.56'`. `parseCurrency` accepts the same format with an optional `EUR` or € prefix or suffix. `formatGreekNumber(value, places?)` groups thousands and preserves the input scale unless you specify a precision. `amountToGreekWords` spells euros and cents in Greek for amounts below a trillion euros in magnitude.

`toMinorUnits` returns `bigint` and `fromMinorUnits` returns a decimal string. Both default to two decimal places. `roundAmount(value, places?, mode?)` accepts 0 to 100 places and supports `half-away` (default), `half-even` and `truncate`.

| Function | Behavior |
| --- | --- |
| `calculateDiscount(price, value, kind?)` | Returns `original`, `discount` and `total`. Use `percent` (default) or `fixed`. |
| `calculateMarkup(cost, rate)` | Adds a percentage to cost and returns the selling price. |
| `calculateMargin(cost, price)` | Returns profit as a percentage of the selling price. The price must be positive. |
| `calculateWithholdingTax(base, rate)` | Rounds the base to cents before applying the supplied rate. |
| `calculatePricePerUnit(amount, quantity, places?)` | Divides by a positive quantity, then rounds once. Defaults to two decimal places. |
| `calculateInvoiceTotals(lines, deductions?)` | Applies `discount: { kind, value }` before VAT on each line and deductions after VAT. Returns `net`, `vat`, `gross`, `discount`, `deductions` and `payable`. |
| `allocateAmount(amount, weights)` | Splits cents using nonnegative `bigint` weights. Extra cents go to the largest remainders, breaking ties in input order. |
| `splitInstallments(amount, count)` | Splits an amount into up to 100,000 installments. The first installments get any extra cents. |

`splitInstallments('100.00', 3)` returns `['33.34', '33.33', '33.33']`.

## Calendar

`greek-dev-kit/calendar`

Date values are Gregorian ISO dates (`YYYY-MM-DD`), not local timestamps. Easter uses the Julian computus converted to Gregorian dates. The functions apply the modern holiday rules, not a reconstruction of historical employment law.

| Function | Behavior |
| --- | --- |
| `getOrthodoxEaster(year)` | Gregorian date string. |
| `getFixedHolidays(year, language?)` | Fixed national holidays excluding Labour Day. |
| `getMovableHolidays(year, language?)` | Easter-related holidays and observances. |
| `getHolidays(year, options?)` | Sorted holiday records, including Labour Day and supplied regional holidays. |
| `isHoliday(date, options?)` | `true` for a known holiday or observance, excluding `pending` holidays. |
| `isWorkingDay(date, options?)` | Tests configured weekends and excluded holiday kinds. |
| `getWorkingDays(start, end, options?)` | Returns dates in the inclusive interval. |
| `countWorkingDays(start, end, options?)` | Counts the same days as getWorkingDays without storing the list of dates. |
| `addWorkingDays(start, count, options?)` | Moves forward or backward, excluding the starting date. Zero returns start. |

Calendar functions accept years 1900 through 9998. Out-of-range dates raise `RangeError`, even for `addWorkingDays` with a zero count.

For Greek names use `getHolidays(2026, { language: 'el' })`, `getFixedHolidays(2026, 'el')` or `getMovableHolidays(2026, 'el')`. English (`en`) remains the default. Regional names are kept as supplied.

Default weekends are Saturday and Sunday. By default, mandatory and supplied regional holidays are non-working days. Optional and religious days are not excluded automatically. Use `excludedKinds` to customize.

Use `labourDayTransfers` to provide official year-specific dates. An unresolved transfer is marked `pending`. Provide regional holidays as records with `date`, `name` and `kind`.

```ts
import { getWorkingDays } from 'greek-dev-kit/calendar';

getWorkingDays('2026-04-10', '2026-04-15', {
  excludedKinds: ['mandatory', 'optional', 'religious', 'regional']
});
```

### Dates and deadlines

| Function | Behavior |
| --- | --- |
| `parseGreekDate(value)` | Reads day, month and four-digit year separated by `/`, `.` or `-` and returns an ISO date. |
| `formatGreekDate(iso, weekday?)` | Pass `true` to include the weekday. |
| `formatGreekDateTime(instant)` | Formats a `Date` or Unix timestamp in milliseconds in `Europe/Athens`. |
| `getGreekMonthName(month, form?)` | Months run from 1 to 12. January is `Ιανουάριος` by default and `Ιανουαρίου` with `'genitive'`. |
| `getGreekWeekdayName(day, style?)` | Sunday is `0`. Choose `long` or `short`. |

`getHolidaysBetween(start, end, options?)` includes both dates and `pending` holidays. `getNextHoliday`, `getNextWorkingDay` and `getPreviousWorkingDay` exclude the starting day. The holiday lookup skips `pending` dates. `getLastWorkingDayOfMonth(year, month, options?)` returns `undefined` if none qualifies.

`calculateDueDate(start, days, adjustment?, options?)` adds calendar days and optionally moves a nonworking deadline to the next or previous working day (`none`, `next`, `previous`). `getTaxQuarter` returns year, calendar quarter, start and end.

Supply dated records with `date` and `name` to `getBankHolidays(year, records)` and `getNameDays(date, records)`. They return sorted records and unique names respectively.

## Addresses

`greek-dev-kit/addresses`

Supply your own licensed address records. Each needs `postalCode` and `city`. Optional fields are `street`, `region` and `aliases`. Providers run synchronously, so load the data first.

```ts
import { InMemoryAddressProvider, autocompleteAddress } from 'greek-dev-kit/addresses';
import type { AddressRecord } from 'greek-dev-kit/addresses';

function lookup(records: readonly AddressRecord[]) {
  const provider = new InMemoryAddressProvider(records);
  return autocompleteAddress('Thessaloniki', provider, { limit: 10 });
}
```

| Function or class | Behavior |
| --- | --- |
| `InMemoryAddressProvider(records)` | Indexes exact postal code and city lookups and precomputes search terms. |
| `searchPostalCode(query, provider, options?)` | Searches the provider. Returns matching address records. |
| `autocompleteAddress(query, provider, options?)` | Ranked token search. The limit defaults to 20 in the in-memory provider. |
| `normalizeAddress(value)` | Produces a normalized search string, not an official mailing address. |
| `normalizePostalCode(value)` | Returns five compact digits or throws `RangeError`. |
| `getPostalCodesByCity(city, provider)` | Returns sorted, unique five-digit codes without spaces. An invalid provider code raises `RangeError`. |
| `getCitiesByPostalCode(code, provider)` | Deduplicated and sorted city names. |

`InMemoryAddressProvider` treats `00123` and `001 23` as the same postal code. Add a city or street to search only records with that exact code.

Custom providers implement search, `byPostalCode` and `byCity`. Use `aliases` for alternative transliterations and spelling.

Use `fuzzy: true` in the in-memory provider to allow one insertion, deletion or substitution for text tokens of at least four characters. Numeric tokens stay exact for this step.

`parseAddress` and `formatAddress` support a single line such as `Οδός Δείγματος 12Α, 001 23 Πόλη`. `normalizeStreet` expands Οδ., Λ. and Λεωφ. for search. `equalsAddress` compares the four normalized fields. `searchSettlements(query, records)` filters supplied settlements by name, municipality, `regionalUnit`, region, island or `areaCode`.

## Banking

`greek-dev-kit/banking`

`parseGreekIBAN` and `createGreekIBAN` use strings for `bankCode` (3 digits), `branchCode` (4 digits) and `accountNumber` (16 alphanumeric characters).

`getBankByIBAN(iban, banks)` selects a supplied bank record with its name and BIC. Missing codes return `undefined` and ambiguous codes raise `RangeError`.

`generateRFPaymentCode` accepts 1 to 21 ASCII letters or digits. `validateRFPaymentCode`, `normalizeRFPaymentCode` and `formatRFPaymentCode` check, compact and group the full reference. `matchesPayment` compares amounts and valid RF references. `validatePaymentAmount` accepts positive euro strings up to 999999999.99 with at most two decimal places.

`createEPCPayload` takes `beneficiary`, Greek `iban`, `amount`, optional `bic` and either `reference` or `message`. It returns UTF-8 QR input text up to 331 bytes. No transfer is initiated.

## Business

`greek-dev-kit/business`

| Function | Behavior |
| --- | --- |
| `getLegalForm(name)` | Recognizes a final ΑΕ, ΟΕ, ΕΕ, ΕΠΕ or ΙΚΕ, allowing spaces and periods. Returns `undefined` for other endings. |
| `normalizeCompanyName(name)` | Normalizes the name and keeps recognized legal forms in uppercase. |
| `equalsCompanyName(a, b)` | Compares normalized names. |
| `formatGreekVATNumber(afm)` | Validates the AFM and prefixes it with `EL`. |
| `lookupKAD(code, activities)` | Returns the matching activity or `undefined`. |
| `validateKAD(code, activities)` | Checks whether the activity code appears in your list. |
| `lookupDOY(code, offices)` | Returns the matching tax office or `undefined`. |

Supply `code` and `description` for each activity and tax office. Codes must match exactly.

## Privacy

`greek-dev-kit/privacy`

| Function | What stays visible |
| --- | --- |
| `maskAFM(value)`, `maskPhone(value)` | Last three digits. |
| `maskAMKA(value)` | Last two digits. |
| `maskIBAN(value)` | Country code and last four characters. |
| `maskEmail(value)` | Domain after `***@`. |
| `maskIdentityCard(value)` | Last two characters. Accepts 6 to 20 letters or digits after removing spaces and hyphens. Does not verify the document. |

`detectSensitiveFields` returns the kinds of potential matches found in text. `redactGreekIdentifiers` replaces email, Greek IBAN, phone, AMKA and AFM patterns with labels. Heuristics can miss data or redact unrelated numbers. Review output before sharing.

## File interchange

`greek-dev-kit/interchange`

Supported encodings are `utf-8`, `windows-1253` and `iso-8859-7`.

| Function | Behavior |
| --- | --- |
| `decodeGreekText(bytes, encoding)` | Decodes a `Uint8Array` with `TextDecoder`. |
| `encodeGreekText(value, encoding, bom?)` | Returns a `Uint8Array`. Only UTF-8 supports the optional BOM. Unrepresentable characters cause an error. |
| `convertGreekEncoding(bytes, from, to)` | Converts bytes between encodings. |
| `parseGreekCSV(value, delimiter?)` | Returns an array of rows with string fields. |
| `formatGreekCSV(rows, delimiter?, escapeFormulas?)` | Returns CSV text. Formula escaping is on by default. |
| `normalizeColumnName(value)` | Produces a lowercase key. |
| `sanitizeFilename(value)` | Replaces reserved characters. |
| `formatFixedWidth(values, widths)` | Pads fields with spaces. Widths count Unicode code points. |

Both CSV functions default to `;`. Export prefixes possible formulas, including negative numbers, with an apostrophe. Set `escapeFormulas` to `false` only for trusted input.

## Registry lookups

`greek-dev-kit/registries` (Node.js)

`lookupGEMI(number, apiKey, options?)` requests a company by its twelve-digit number and returns `arGemi` as a string and `coNameEl` as the Greek name.

`verifyGreekVAT(afm, options?)` checks a Greek VAT number through VIES and returns `valid` and `requestDate`.

Calling either transmits the identifier to the respective registry. Keep the key on the server.

Both accept an optional fetch implementation and `AbortSignal` via `fetch` and `signal`. Requests time out after 30 seconds. HTTP errors, malformed replies and responses larger than 4 MiB reject the promise. A failed request does not establish that a number is invalid.

## myDATA

`greek-dev-kit/mydata` (Node.js)

Use the SDK only on a trusted Node.js server. The client defaults to the AADE test environment and never retries a request automatically.

```ts
import { MyDataClient } from 'greek-dev-kit/mydata';

const { MYDATA_USER_ID, MYDATA_SUBSCRIPTION_KEY } = process.env;
if (!MYDATA_USER_ID || !MYDATA_SUBSCRIPTION_KEY) throw new Error('Missing myDATA credentials');

const client = new MyDataClient({
  userId: MYDATA_USER_ID,
  subscriptionKey: MYDATA_SUBSCRIPTION_KEY,
  environment: 'test',
  timeoutMs: 30000
});
```

No API call is made by this example.

### Prepare XML locally

| Function | Behavior |
| --- | --- |
| `invoicesDocument(invoices)` | Builds an `InvoicesDoc` `XmlElement` from a nonempty array of `MyDataInvoice` records. |
| `incomeClassificationDocument(entries)` | Builds `IncomeClassificationsDoc` from an array of `MyDataIncomeClassification` records or an array of `XmlElement` nodes. |
| `expenseClassificationDocument(entries)` | Builds `ExpensesClassificationsDoc` from an array of `MyDataExpenseClassification` records or an array of `XmlElement` nodes. |
| `paymentMethodsDocument(entries)` | Builds `PaymentMethodsDoc` offline from an array of `MyDataPayment` records. |
| `serializeMyDataDocument(input)` | Checks an XML string or `XmlElement` and returns XML without a network request. |
| `serializeXml(element)` | Escapes text and attributes and serializes ordered XML. |
| `parseXml(xml)` | Parses XML into a generic object with string values. Namespace prefixes are removed. |

Use the XSD field names to prepare XML locally. Supply scalar values as strings, including amounts, dates and MARKs. Repeated elements take arrays. Each invoice requires an `invoiceHeader`, at least one `invoiceDetails` row and an `invoiceSummary`.

```ts
import { invoicesDocument, serializeMyDataDocument } from 'greek-dev-kit/mydata';
import type { MyDataInvoice } from 'greek-dev-kit/mydata';

function invoiceXml(invoice: MyDataInvoice): string {
  return serializeMyDataDocument(invoicesDocument([invoice]));
}
```

Each classification entry requires `invoiceMark`. Supply either `transactionMode` (`'1'` or `'2'`) or a nonempty list of lines in `invoicesIncomeClassificationDetails` for income or `invoicesExpensesClassificationDetails` for expenses.

Before sending invoices or classifications, the client checks XML namespaces, order, cardinality, required fields and selected values. Invalid XML raises `MyDataError` of kind `xml`.

Use nonblank text, `YYYY-MM-DD` dates, `HH:mm:ss` times without a time zone and nonnegative amounts with up to two decimal places. Omit the read-only `deliveryLifecycle` field.

Checks do not cover every country, currency or classification code, reconciliation of totals or invoice-specific business rules. The generic `serializeXml` function skips schema checks.

Supply `invoiceMark`, `paymentMethodDetails`, `totalGrossValue` and optionally `entityVatNumber` for each payment. At least one line must have `type: '7'` (POS). The amounts must sum to the original invoice gross. The builder checks `totalGrossValue` locally and omits it from the XML.

### Submit and cancel

| Client method | Behavior |
| --- | --- |
| `sendInvoices(document)` | POST `InvoicesDoc`. Returns individual statuses and `allSuccessful`. |
| `cancelInvoice(mark, entityVatNumber?)` | Cancels an invoice by MARK. |
| `sendIncomeClassification(document)` | POST `IncomeClassificationsDoc`. |
| `sendExpensesClassification(document)` | POST `ExpensesClassificationsDoc`. |
| `sendPaymentsMethod(entries)` | Submits payment methods and returns individual statuses. |

`allSuccessful` is true only when every status is `Success` and there are no business errors. `paymentMethodMark` is a string when present. Incomplete error records or invalid MARKs in a submission response raise `MyDataError` of kind `xml`.

### Retrieve documents

| Client method | Behavior |
| --- | --- |
| `requestDocs(query)` | GET received documents after MARK. Returns lists and optional continuation token. |
| `requestTransmittedDocs(query)` | GET transmitted documents after MARK. |
| `iterateDocs(query)` | Yields received document pages as an async iterator. |
| `iterateTransmittedDocs(query)` | Yields transmitted document pages as an async iterator. |

MARKs are strings to avoid loss of integer precision. The query requires `mark` (use `'0'` for the first request), and supports `dateFrom`, `dateTo`, `entityVatNumber`, `receiverVatNumber`, `invType`, `maxMark` and both pagination keys.

The client accepts `dateFrom` and `dateTo` as `DD/MM/YYYY`. A single date selects that day. Invalid dates and reversed ranges raise `RangeError` before the request.

[AADE ERP API 2.0.2, §§ 4.2.6 and 4.2.7](https://www.aade.gr/sites/default/files/2026-09/myDATA%20API%20Documentation%20v2.0.2_official_erp_1.pdf) describes pagination for both endpoints. Use `for await...of` to fetch one `MyDataDocuments` page per iteration. `break` stops further requests.

To resume, pass both keys from the last page’s `continuationToken` with the original filters. Missing or blank keys in a supplied pair raise `RangeError`. An incomplete or repeated token from AADE stops iteration with a `MyDataError` of kind `xml`.

### Reports and delivery notes

| Client method | Behavior |
| --- | --- |
| `requestMyIncome(query)`, `requestMyExpenses(query)` | Return the contents of `RequestedBookInfo`. Optional filters include `counterVatNumber` and `invType`. |
| `requestVatInfo(query), requestE3Info(query)` | Return the contents of `RequestedVatInfo` or `RequestedE3Info`. When `groupedPerDay` is true, omit pagination keys. |
| `getDeliveryNoteStatus(query)` | Accepts mark with optional `issuerVatNumber` or an HTTPS `qrUrl` by itself. Returns `invoiceMark`, status, `dispatchTimestamp` and `lifecycleHistory`. |

All four report methods require `dateFrom` and `dateTo` in `DD/MM/YYYY` format and accept optional `entityVatNumber` and paired continuation keys. Each call returns one page as an `XmlObject` with string values.

For delivery status by MARK, include the issuer’s VAT number when acting as a non-issuer.

### Errors and cancellation

The client’s `signal` option applies to all its calls. Cancellation raises `MyDataError` of kind `aborted`.

Check every submission status, including partial failure. `MyDataError` reports transport, HTTP, rate-limit, timeout, XML and response-size errors. `Retry-After` is exposed without retrying. After a timeout, cancellation or network failure, check what AADE recorded before resubmitting.

Inject a fetch implementation for local mocks. Never log credentials, invoice payloads, response bodies or full query URLs.
