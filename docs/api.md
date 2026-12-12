# API reference

[Ελληνικά](/el/api) | **English**

## Validators

All inputs are strings to retain leading zeroes. A true result is a structural check, not an issuance or ownership check.

| Function | Contract |
| --- | --- |
| validateAFM(value) | Boolean; accepts a nine-digit AFM, optionally prefixed EL. |
| validateAMKA(value) | Boolean; checks eleven digits, a possible DDMMYY date and Luhn checksum. |
| validateIBAN(value) | Boolean; checks registered country BBAN format and MOD97-10. |
| validateGreekIBAN(value) | Boolean; restricts validation to GR. |
| formatIBAN(value) | Validates and returns groups of four; throws RangeError on invalid input. |
| validatePostalCode(value) | Boolean; five ASCII digits with an optional space after the third digit. |
| formatPostalCode(value) | Inserts a space after the third digit and keeps leading zeros. Throws RangeError for invalid input. |

## Text

| Function | Contract |
| --- | --- |
| toGreeklish(value, mode?) | Standard-style or informal transliteration; mode defaults to standard. |
| fromGreeklish(value) | Heuristic Latin-to-Greek conversion; ambiguous, not reversible. |
| removeAccents(value) | Unicode decomposition and removal of combining marks, including diaeresis. |
| normalizeGreek(value) | Accent removal, lowercase, final-sigma folding and whitespace normalization. |
| containsGreek(value) | True when at least one Greek-script character is present. |
| isGreek(value) | True when Greek script is present and all letters are Greek. |

```ts
import { normalizeGreek, toGreeklish } from 'greek-dev-kit/text';

normalizeGreek('Αθήνα');
toGreeklish('Καλημέρα', 'informal');
```

`toGreeklish` converts `Θεσσαλονίκη` to `Thessaloniki` and `ΘΕΣΣΑΛΟΝΙΚΗ` to `THESSALONIKI`.

## Finance

Amounts accept plain decimal strings or finite numbers. Prefer decimal strings, especially when values originate in financial systems. Rates are percentages, e.g. 24 for 24%. Internally arithmetic uses BigInt. The input amount is rounded to cents first, then tax is rounded to cents using half away from zero. Negative amounts are supported for adjustments. Results are decimal strings.

| Function | Contract |
| --- | --- |
| calculateVAT(net, rate?) | Returns { net, vat, gross, rate }; defaults to 24%. |
| calculateVATTotals(lines) | Accepts an iterable of { net, rate } pairs. Rounds each line as in calculateVAT and returns net, vat and gross totals as decimal strings. Empty input gives "0.00" for each total. |
| addVAT(net, rate?) | Returns gross amount as a decimal string. |
| removeVAT(gross, rate?) | Returns the breakdown with net calculated from gross. |
| getVATRates(region?, effectiveDate?) | Returns the rate snapshot for mainland or eligible-island, for dates 2026-01-01 through 2026-12-11. |
| formatCurrency(amount, currency?, locale?) | Uses Intl.NumberFormat; defaults to EUR and el-GR; accepts number or bigint. |

```ts
import { calculateVAT, calculateVATTotals, getVATRates, removeVAT } from 'greek-dev-kit/finance';

const rates = getVATRates('mainland', '2026-12-11');
const result = calculateVAT('19.99', rates.standard);
const reverse = removeVAT(result.gross, rates.standard);
const totals = calculateVATTotals([
  { net: '10.00', rate: 24 },
  { net: '5.00', rate: 13 }
]);
```

Here `calculateVATTotals` returns `{ net: '15.00', vat: '3.05', gross: '18.05' }`.

The island rate is selected only by the caller. Tax exemptions, special categories, transaction eligibility and invoice-level rounding remain the caller's responsibility.

## Calendar

Date values are Gregorian ISO dates (YYYY-MM-DD), not local timestamps. Easter uses the Julian computus converted to Gregorian dates. The functions apply the modern holiday rules, not a reconstruction of historical employment law.

| Function | Contract |
| --- | --- |
| getOrthodoxEaster(year) | Gregorian date string. |
| getFixedHolidays(year) | Fixed national holidays excluding Labour Day. |
| getMovableHolidays(year) | Easter-related holidays and observances. |
| getHolidays(year, options?) | Sorted holiday records, including Labour Day and supplied regional holidays. |
| isHoliday(date, options?) | True for a known holiday or observance, excluding pending holidays. |
| isWorkingDay(date, options?) | Tests configured weekends and excluded holiday kinds. |
| getWorkingDays(start, end, options?) | Returns dates in the inclusive interval. |
| countWorkingDays(start, end, options?) | Counts the same days as getWorkingDays without storing the list of dates. |
| addWorkingDays(start, count, options?) | Moves forward or backward, excluding the starting date; zero returns start. |

Default weekends are Saturday and Sunday. By default, mandatory and supplied regional holidays are non-working days; optional and religious days are not excluded automatically. Use excludedKinds to customize. Use labourDayTransfers to provide official year-specific dates; an unresolved transfer is marked pending. Provide regional holidays as records with date, name and kind.

```ts
import { getWorkingDays } from 'greek-dev-kit/calendar';

getWorkingDays('2026-04-10', '2026-04-15', {
  excludedKinds: ['mandatory', 'optional', 'religious', 'regional']
});
```

## Addresses

No postal dataset is bundled. Supply licensed records with postalCode, city and optional street, region and aliases. The provider interface is synchronous; load any external data before constructing it.

```ts
import { InMemoryAddressProvider, autocompleteAddress } from 'greek-dev-kit/addresses';
import type { AddressRecord } from 'greek-dev-kit/addresses';

function lookup(records: readonly AddressRecord[]) {
  const provider = new InMemoryAddressProvider(records);
  return autocompleteAddress('Thessaloniki', provider, { limit: 10 });
}
```

| Function or class | Contract |
| --- | --- |
| InMemoryAddressProvider(records) | Indexes exact postal code and city lookups; precomputes search terms. |
| searchPostalCode(query, provider, options?) | Searches the provider; returns matching address records. |
| autocompleteAddress(query, provider, options?) | Ranked token search; limit defaults to 20 in the in-memory provider. |
| normalizeAddress(value) | Produces a normalized search string, not an official mailing address. |
| normalizePostalCode(value) | Returns five compact digits or throws. |
| getPostalCodesByCity(city, provider) | Deduplicated and sorted codes. |
| getCitiesByPostalCode(code, provider) | Deduplicated and sorted city names. |

InMemoryAddressProvider treats `00123` and `001 23` as the same postal code. Add a city or street to search only records with that exact code.

Custom providers implement search, byPostalCode and byCity. Use aliases for alternative transliterations and spelling.

## myDATA

Use only on a trusted Node.js server. The client defaults to the AADE test environment. It never automatically retries requests. The transport accepts caller-created schema-valid XML or ordered XmlElement trees; it does not yet include complete XSD-derived invoice models or validation.

```ts
import { MyDataClient } from 'greek-dev-kit/mydata';

const client = new MyDataClient({
  userId: process.env.MYDATA_USER_ID!,
  subscriptionKey: process.env.MYDATA_SUBSCRIPTION_KEY!,
  environment: 'test',
  timeoutMs: 30000
});
```

No API call is made by this example.

| Method | Contract |
| --- | --- |
| sendInvoices(document) | POST InvoicesDoc; returns individual statuses and allSuccessful. |
| requestDocs(query) | GET received documents after MARK; returns lists and optional continuation token. |
| requestTransmittedDocs(query) | GET transmitted documents after MARK. |
| iterateDocs(query) | Yields received document pages as an async iterator. |
| iterateTransmittedDocs(query) | Yields transmitted document pages as an async iterator. |
| cancelInvoice(mark, entityVatNumber?) | POST cancellation, with MARK in query. |
| sendIncomeClassification(document) | POST IncomeClassificationsDoc. |
| sendExpensesClassification(document) | POST ExpensesClassificationsDoc. |
| serializeXml(element) | Escapes text and attributes and serializes ordered XML. |
| parseXml(xml) | Parses XML into a generic object with string values; namespace prefixes are removed. |
| incomeClassificationDocument(children) | Creates an income classification root with namespace. |
| expenseClassificationDocument(children) | Creates an expense classification root with namespace. |

[AADE ERP API 2.0.2, §§ 4.2.6 and 4.2.7](https://www.aade.gr/sites/default/files/2026-09/myDATA%20API%20Documentation%20v2.0.2_official_erp_1.pdf) describes pagination for both endpoints. Use `for await...of` to fetch one `MyDataDocuments` page per iteration. `break` stops further requests. To resume, pass both keys from the last page’s `continuationToken` with the original filters. Missing or blank keys in a supplied pair raise `RangeError`. An incomplete or repeated token from AADE stops iteration with a `MyDataError` of kind `xml`.

MARKs are strings to avoid loss of integer precision. The query requires mark (use zero for initial retrieval), and supports dateFrom, dateTo, entityVatNumber, receiverVatNumber, invType, maxMark and both pagination keys. Consult the current AADE specification for date format and filtering semantics.

Check every submission status, including partial failure. MyDataError reports transport, HTTP, rate-limit, timeout, XML and response-size errors; Retry-After is exposed without retrying. On ambiguous submission failures reconcile with AADE before resubmitting. Inject a fetch implementation for local mocks. Never log credentials, invoice payloads, response bodies or full query URLs.
