# Οδηγός API

**Ελληνικά** | [English](/api)

## Έλεγχοι εγκυρότητας

Οι συναρτήσεις δέχονται τιμές τύπου string ώστε να μη χάνονται τα αρχικά μηδενικά. Η τιμή true σημαίνει ότι ο αριθμός έχει έγκυρη δομή. Δεν επιβεβαιώνει ότι έχει εκδοθεί ή ότι ανήκει σε συγκεκριμένο πρόσωπο.

| Συνάρτηση | Περιγραφή |
| --- | --- |
| validateAFM(value) | Επιστρέφει boolean. Δέχεται εννιαψήφιο ΑΦΜ, προαιρετικά με πρόθεμα EL. |
| normalizeAFM(value) | Ελέγχει τον ΑΦΜ και επιστρέφει τα εννέα ψηφία χωρίς το πρόθεμα EL. Για άκυρο ΑΦΜ προκύπτει RangeError. |
| validateAMKA(value) | Ελέγχει τα 11 ψηφία, την εγκυρότητα της ημερομηνίας DDMMYY και το ψηφίο ελέγχου με τον αλγόριθμο Luhn. |
| validateIBAN(value) | Ελέγχει τη μορφή BBAN της χώρας και το ψηφίο ελέγχου με MOD97-10. |
| validateGreekIBAN(value) | Ελέγχει αποκλειστικά ελληνικά IBAN (GR). |
| normalizeIBAN(value) | Αφαιρεί τα κενά, μετατρέπει τα λατινικά γράμματα σε κεφαλαία και ελέγχει το IBAN. Για άκυρο IBAN προκύπτει RangeError. |
| formatIBAN(value) | Επιστρέφει το IBAN σε ομάδες τεσσάρων χαρακτήρων. Για άκυρο IBAN προκύπτει RangeError. |
| validatePostalCode(value) | Ελέγχει αν υπάρχουν πέντε ψηφία ASCII με προαιρετικό κενό μετά το τρίτο ψηφίο. |
| formatPostalCode(value) | Βάζει κενό μετά το τρίτο ψηφίο και διατηρεί τα αρχικά μηδενικά. Αν η μορφή είναι άκυρη, προκύπτει RangeError. |

## Κείμενο

| Συνάρτηση | Περιγραφή |
| --- | --- |
| toGreeklish(value, mode?) | Μετατρέπει ελληνικούς χαρακτήρες σε λατινικούς. Επιλογές standard (κατά προσέγγιση εφαρμογή του προτύπου) και informal. |
| fromGreeklish(value) | Μετατρέπει Greeklish σε ελληνικούς χαρακτήρες κατά προσέγγιση. Δεν μπορεί να ανακτήσει με βεβαιότητα το αρχικό κείμενο. |
| removeAccents(value) | Αποσύνθεση Unicode και αφαίρεση συνδυαστικών σημείων, συμπεριλαμβανομένων των διαλυτικών. |
| normalizeGreek(value) | Αφαίρεση τόνων, μετατροπή σε πεζά, αντικατάσταση του τελικού ς με σ και σύμπτυξη διαδοχικών κενών. |
| containsGreek(value) | True όταν υπάρχει τουλάχιστον ένας χαρακτήρας ελληνικής γραφής. |
| isGreek(value) | True όταν υπάρχει ελληνική γραφή και όλα τα γράμματα είναι ελληνικά. |

```ts
import { normalizeGreek, toGreeklish } from 'greek-dev-kit/text';

normalizeGreek('Αθήνα');
toGreeklish('Καλημέρα', 'informal');
```

Η `toGreeklish` μετατρέπει το `Θεσσαλονίκη` σε `Thessaloniki` και το `ΘΕΣΣΑΛΟΝΙΚΗ` σε `THESSALONIKI`.

Στη λειτουργία `standard`, το `μπ` γίνεται `b` στην αρχή και στο τέλος της λέξης και `mp` στη μέση. Για παράδειγμα, το `κλαμπ` γίνεται `klab`. Στα `αυ`, `ευ`, `ηυ` και `ου`, αν τονίζεται το πρώτο φωνήεν ή το δεύτερο έχει διαλυτικά, τα γράμματα μεταγράφονται χωριστά. Η `toGreeklish` διατηρεί το υπόλοιπο κείμενο στην αρχική του μορφή Unicode.

## ΦΠΑ και χρηματικά ποσά

Τα ποσά μπορούν να δοθούν ως δεκαδικές τιμές τύπου string ή ως πεπερασμένοι αριθμοί. Για οικονομικά δεδομένα προτιμήστε string. Οι συντελεστές δίνονται ως ποσοστά, π.χ. 24 για 24%. Οι υπολογισμοί γίνονται με BigInt ώστε να αποφεύγονται τα σφάλματα κινητής υποδιαστολής. Πρώτα στρογγυλοποιείται το αρχικό ποσό σε δύο δεκαδικά ψηφία και έπειτα ο ΦΠΑ. Στο ακριβές μισό λεπτό η στρογγυλοποίηση γίνεται προς τα πάνω για θετικά ποσά και προς τα κάτω για αρνητικά. Υποστηρίζονται αρνητικά ποσά για διορθωτικές εγγραφές. Τα αποτελέσματα επιστρέφονται ως string.

Οι συναρτήσεις υπολογισμού ΦΠΑ δέχονται έως 100 ψηφία ανά τιμή, με τελεία ως υποδιαστολή. Η εκθετική γραφή, οι μη έγκυρες τιμές και οι αρνητικοί συντελεστές προκαλούν `RangeError`.

| Συνάρτηση | Περιγραφή |
| --- | --- |
| calculateVAT(net, rate?) | Επιστρέφει { net, vat, gross, rate }, με προεπιλογή 24%. |
| calculateVATTotals(lines) | Δέχεται γραμμές με net και rate. Στρογγυλοποιεί ανά γραμμή όπως η calculateVAT και επιστρέφει τα αθροίσματα net, vat και gross ως δεκαδικά string. Για κενή λίστα επιστρέφει «0.00» σε κάθε πεδίο. |
| calculateVATByRate(lines) | Επιστρέφει έναν πίνακα VATBreakdown με τα σύνολα ανά συντελεστή, με τη σειρά που εμφανίζονται οι συντελεστές. Οι τιμές 24 και "24.00" ανήκουν στην ίδια ομάδα με rate "24". Για κενή είσοδο επιστρέφει []. |
| addVAT(net, rate?) | Επιστρέφει το ποσό με ΦΠΑ ως δεκαδική συμβολοσειρά. |
| removeVAT(gross, rate?) | Υπολογίζει την καθαρή αξία και τον ΦΠΑ από το συνολικό ποσό. |
| getVATRates(region?, effectiveDate?) | Επιστρέφει τους καταγεγραμμένους συντελεστές για mainland ή eligible-island, για ημερομηνίες από 2026-01-01 έως 2026-12-12. |
| formatCurrency(amount, currency?, locale?) | Δέχεται number, bigint ή δεκαδικό string. Η Intl.NumberFormat μορφοποιεί το ποσό με βάση το νόμισμα και τη γλώσσα. Προεπιλογές EUR και el-GR. |

```ts
import { calculateVAT, calculateVATByRate, calculateVATTotals, formatCurrency, getVATRates, removeVAT } from 'greek-dev-kit/finance';

const rates = getVATRates('mainland', '2026-12-12');
const result = calculateVAT('19.99', rates.standard);
const reverse = removeVAT(result.gross, rates.standard);
const lines = [
  { net: '10.00', rate: 24 },
  { net: '5.00', rate: 13 }
];
const totals = calculateVATTotals(lines);
const byRate = calculateVATByRate(lines);
const payable = formatCurrency(totals.gross);
```

Στο παράδειγμα, η `calculateVATTotals` επιστρέφει `{ net: '15.00', vat: '3.05', gross: '18.05' }`.

Η `calculateVATByRate` αθροίζει τα ήδη στρογγυλοποιημένα ποσά κάθε γραμμής. Για να διατηρήσετε την ακρίβεια, περάστε το `gross` απευθείας στη `formatCurrency` σε περιβάλλον με υποστήριξη δεκαδικών string στην `Intl.NumberFormat` (ECMA-402).

Η εφαρμογή ελέγχει αν η συναλλαγή υπάγεται σε μειωμένο νησιωτικό συντελεστή, απαλλαγή ή ειδικό καθεστώς και ορίζει τους κανόνες στρογγυλοποίησης για το σύνολο του παραστατικού.

## Ημερολόγιο

Οι ημερομηνίες δίνονται σε μορφή ISO YYYY-MM-DD, χωρίς ώρα ή ζώνη ώρας. Η ημερομηνία του ορθόδοξου Πάσχα υπολογίζεται με βάση το Ιουλιανό ημερολόγιο και μετατρέπεται στο Γρηγοριανό. Οι κανόνες αργιών βασίζονται στο σημερινό καθεστώς, όχι στην εργατική νομοθεσία κάθε παλαιότερου έτους.

| Συνάρτηση | Περιγραφή |
| --- | --- |
| getOrthodoxEaster(year) | Γρηγοριανή ημερομηνία ως συμβολοσειρά. |
| getFixedHolidays(year, language?) | Σταθερές εθνικές αργίες, εκτός Πρωτομαγιάς. |
| getMovableHolidays(year, language?) | Αργίες και εορτές που σχετίζονται με το Πάσχα. |
| getHolidays(year, options?) | Λίστα αργιών σε χρονολογική σειρά, μαζί με την Πρωτομαγιά και τυχόν τοπικές αργίες που έχετε ορίσει. |
| isHoliday(date, options?) | True για γνωστή αργία ή εορτή, εξαιρουμένων των εκκρεμών ημερομηνιών. |
| isWorkingDay(date, options?) | Ελέγχει αν η ημερομηνία είναι εργάσιμη, με βάση τις ρυθμίσεις για τα Σαββατοκύριακα και τις αργίες. |
| getWorkingDays(start, end, options?) | Επιστρέφει τις εργάσιμες ημερομηνίες στο διάστημα, μαζί με την πρώτη και την τελευταία αν είναι εργάσιμες. |
| countWorkingDays(start, end, options?) | Μετρά τις ίδιες ημέρες με τη getWorkingDays χωρίς να αποθηκεύει τη λίστα των ημερομηνιών. |
| addWorkingDays(start, count, options?) | Προσθέτει ή αφαιρεί εργάσιμες ημέρες χωρίς να μετρά την αρχική. Για count = 0 επιστρέφει την αρχική ημερομηνία. |

Οι συναρτήσεις ημερολογίου δέχονται έτη από το 1900 έως και το 9998. Εκτός αυτών των ορίων προκύπτει `RangeError`, ακόμη και για `addWorkingDays` με μηδενικό πλήθος ημερών. Για ελληνικά ονόματα αργιών καλέστε `getHolidays(2026, { language: 'el' })`, `getFixedHolidays(2026, 'el')` ή `getMovableHolidays(2026, 'el')`. Η προεπιλογή είναι `en`. Τα ονόματα των τοπικών αργιών παραμένουν όπως τα δώσατε.

Από προεπιλογή, το Σάββατο, η Κυριακή, οι υποχρεωτικές αργίες και οι τοπικές αργίες που έχετε προσθέσει δεν θεωρούνται εργάσιμες ημέρες. Οι προαιρετικές αργίες και οι θρησκευτικές εορτές δεν εξαιρούνται αυτόματα. Μπορείτε να αλλάξετε τις κατηγορίες με excludedKinds. Με το labourDayTransfers ορίζετε τις επίσημες μεταφορές της Πρωτομαγιάς ανά έτος. Αν η ημερομηνία μεταφοράς δεν είναι γνωστή, η αργία σημειώνεται ως pending. Για τις τοπικές αργίες χρησιμοποιήστε εγγραφές με date, name και kind.

```ts
import { getWorkingDays } from 'greek-dev-kit/calendar';

getWorkingDays('2026-04-10', '2026-04-15', {
  excludedKinds: ['mandatory', 'optional', 'religious', 'regional']
});
```

## Διευθύνσεις

Η βιβλιοθήκη δεν περιλαμβάνει βάση ταχυδρομικών κωδίκων. Χρησιμοποιήστε δεδομένα για τα οποία έχετε δικαίωμα χρήσης, με πεδία postalCode, city και προαιρετικά street, region και aliases. Το interface του παρόχου είναι synchronous, οπότε φορτώστε τα δεδομένα πριν δημιουργήσετε τον πάροχο.

```ts
import { InMemoryAddressProvider, autocompleteAddress } from 'greek-dev-kit/addresses';
import type { AddressRecord } from 'greek-dev-kit/addresses';

function lookup(records: readonly AddressRecord[]) {
  const provider = new InMemoryAddressProvider(records);
  return autocompleteAddress('Thessaloniki', provider, { limit: 10 });
}
```

| Συνάρτηση ή κλάση | Περιγραφή |
| --- | --- |
| InMemoryAddressProvider(records) | Δημιουργεί ευρετήρια για ακριβείς αναζητήσεις ταχυδρομικού κώδικα και πόλης και προϋπολογίζει όρους αναζήτησης. |
| searchPostalCode(query, provider, options?) | Αναζητά στον πάροχο και επιστρέφει αντίστοιχες εγγραφές διευθύνσεων. |
| autocompleteAddress(query, provider, options?) | Αναζήτηση όρων με κατάταξη αποτελεσμάτων. Το InMemoryAddressProvider επιστρέφει έως 20 αποτελέσματα από προεπιλογή. |
| normalizeAddress(value) | Παράγει κανονικοποιημένη συμβολοσειρά αναζήτησης, όχι επίσημη ταχυδρομική διεύθυνση. |
| normalizePostalCode(value) | Επιστρέφει πέντε συνεχόμενα ψηφία ή πετάει σφάλμα. |
| getPostalCodesByCity(city, provider) | Επιστρέφει ταξινομημένους πενταψήφιους κώδικες χωρίς κενά ή διπλότυπα. Άκυρος κώδικας από τον πάροχο προκαλεί RangeError. |
| getCitiesByPostalCode(code, provider) | Ταξινομημένα ονόματα πόλεων χωρίς διπλότυπα. |

Στο InMemoryAddressProvider, οι αναζητήσεις `00123` και `001 23` αντιστοιχούν στον ίδιο ταχυδρομικό κώδικα. Αν προσθέσετε όνομα πόλης ή οδού, η αναζήτηση περιορίζεται στις εγγραφές με αυτόν τον κώδικα.

Για δικό σας πάροχο, υλοποιήστε search, byPostalCode και byCity. Χρησιμοποιήστε aliases για εναλλακτικές μεταγραφές και ορθογραφίες.

## myDATA

Χρησιμοποιήστε το SDK μόνο σε έμπιστο server Node.js. Ο client συνδέεται από προεπιλογή στο δοκιμαστικό περιβάλλον και δεν επαναλαμβάνει αυτόματα τα αιτήματα.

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

Το παράδειγμα δεν πραγματοποιεί κλήση API.

| Μέθοδος | Περιγραφή |
| --- | --- |
| sendInvoices(document) | POST InvoicesDoc. Επιστρέφει επιμέρους καταστάσεις και allSuccessful. |
| requestDocs(query) | GET παραληφθέντων εγγράφων μετά από MARK. Επιστρέφει λίστες και προαιρετικά στοιχεία για την επόμενη σελίδα αποτελεσμάτων. |
| requestTransmittedDocs(query) | GET διαβιβασθέντων εγγράφων μετά από MARK. |
| iterateDocs(query) | Επιστρέφει τις σελίδες των παραστατικών που έχετε λάβει, μία κάθε φορά. |
| iterateTransmittedDocs(query) | Επιστρέφει τις σελίδες των παραστατικών που έχετε διαβιβάσει, μία κάθε φορά. |
| cancelInvoice(mark, entityVatNumber?) | POST ακύρωσης, με MARK ως query parameter. |
| sendIncomeClassification(document) | POST IncomeClassificationsDoc. |
| sendExpensesClassification(document) | POST ExpensesClassificationsDoc. |
| invoicesDocument(invoices) | Δέχεται πίνακα MyDataInvoice με τουλάχιστον ένα παραστατικό και επιστρέφει δέντρο XmlElement με ρίζα InvoicesDoc. |
| serializeMyDataDocument(input) | Ελέγχει XML ή δέντρο XmlElement και επιστρέφει XML χωρίς να το στείλει στην ΑΑΔΕ. |
| serializeXml(element) | Μετατρέπει ένα δέντρο XmlElement σε XML με τη σωστή σειρά στοιχείων και κάνει escaping στους ειδικούς χαρακτήρες. |
| parseXml(xml) | Μετατρέπει XML σε αντικείμενο με τιμές string και αφαιρεί τα προθέματα XML namespace. |
| incomeClassificationDocument(entries) | Δέχεται πίνακα MyDataIncomeClassification ή πίνακα XmlElement και δημιουργεί το IncomeClassificationsDoc. |
| expenseClassificationDocument(entries) | Δέχεται πίνακα MyDataExpenseClassification ή πίνακα XmlElement και δημιουργεί το ExpensesClassificationsDoc. |

Για να ετοιμάσετε το XML τοπικά, χρησιμοποιήστε τα ονόματα πεδίων του XSD. Οι απλές τιμές είναι string, ακόμη και για ποσά, ημερομηνίες και MARK. Τα επαναλαμβανόμενα στοιχεία δίνονται ως πίνακες. Κάθε παραστατικό χρειάζεται `invoiceHeader`, τουλάχιστον μία γραμμή `invoiceDetails` και `invoiceSummary`.

```ts
import { invoicesDocument, serializeMyDataDocument } from 'greek-dev-kit/mydata';
import type { MyDataInvoice } from 'greek-dev-kit/mydata';

function invoiceXml(invoice: MyDataInvoice): string {
  return serializeMyDataDocument(invoicesDocument([invoice]));
}
```

Το `invoiceMark` είναι υποχρεωτικό σε κάθε εγγραφή χαρακτηρισμού. Δώστε είτε `transactionMode` (`'1'` ή `'2'`) είτε τις γραμμές στο `invoicesIncomeClassificationDetails` για έσοδα ή στο `invoicesExpensesClassificationDetails` για έξοδα.

Πριν από την αποστολή παραστατικών και χαρακτηρισμών, ο client ελέγχει τα XML namespaces, τη σειρά και το πλήθος των στοιχείων, τα υποχρεωτικά πεδία και επιμέρους τιμές. Μη αποδεκτό XML προκαλεί `MyDataError` τύπου `xml`. Δώστε μη κενά πεδία κειμένου, ημερομηνίες `YYYY-MM-DD`, ώρες `HH:mm:ss` χωρίς ζώνη ώρας και μη αρνητικά ποσά με έως δύο δεκαδικά ψηφία. Παραλείψτε το πεδίο μόνο για ανάγνωση `deliveryLifecycle`. Οι έλεγχοι δεν καλύπτουν όλους τους κωδικούς χωρών, νομισμάτων και χαρακτηρισμών, τη συμφωνία των συνόλων ή τους κανόνες ανά τύπο παραστατικού. Η `serializeXml` παραμένει γενική συνάρτηση χωρίς έλεγχο του σχήματος.

Η [ΑΑΔΕ, ERP API 2.0.2, §§ 4.2.6 και 4.2.7](https://www.aade.gr/sites/default/files/2026-09/myDATA%20API%20Documentation%20v2.0.2_official_erp_1.pdf) περιγράφει τη σελιδοποίηση των δύο μεθόδων. Με `for await...of` κάθε επανάληψη ζητά μία σελίδα `MyDataDocuments` με τα αρχικά φίλτρα. Με `break` σταματάτε τη λήψη. Για να συνεχίσετε αργότερα, περάστε και τα δύο κλειδιά του `continuationToken` μαζί με τα ίδια φίλτρα. Αν δώσετε μόνο ένα κλειδί ή κενή τιμή, προκύπτει `RangeError`. Αν η ΑΑΔΕ επιστρέψει ελλιπή ή επαναλαμβανόμενα κλειδιά, η λήψη σταματά με `MyDataError` τύπου `xml`.

Τα MARK δίνονται ως string ώστε να μην προκύπτει απώλεια ακρίβειας σε μεγάλους ακεραίους. Η παράμετρος mark είναι υποχρεωτική (χρησιμοποιήστε '0' για την πρώτη ανάκτηση). Υποστηρίζονται επίσης dateFrom, dateTo, entityVatNumber, receiverVatNumber, invType, maxMark και τα δύο κλειδιά για τη σελιδοποίηση. Ο client δέχεται `dateFrom` και `dateTo` σε μορφή `DD/MM/YYYY`. Με μία μόνο ημερομηνία η αναζήτηση αφορά τη συγκεκριμένη ημέρα. Άκυρη ημερομηνία ή αντίστροφη σειρά προκαλεί `RangeError` πριν από το αίτημα.

Το `allSuccessful` είναι `true` μόνο αν κάθε εγγραφή έχει `statusCode` ίσο με `Success` και δεν περιέχει σφάλματα. Το `paymentMethodMark` επιστρέφεται ως string όταν υπάρχει. Ελλιπή στοιχεία σφάλματος ή άκυρο MARK στην απόκριση υποβολής προκαλούν `MyDataError` τύπου `xml`.

Ελέγχετε το αποτέλεσμα κάθε παραστατικού, καθώς μια υποβολή μπορεί να έχει πετύχει μόνο εν μέρει. Το MyDataError καλύπτει σφάλματα δικτύου, HTTP, rate limiting, timeout, XML και υπέρβασης του μέγιστου μεγέθους απόκρισης. Η τιμή Retry-After είναι διαθέσιμη χωρίς αυτόματη επανάληψη του αιτήματος. Αν δεν είναι σαφές αν μια υποβολή ολοκληρώθηκε, ελέγξτε πρώτα τι έχει καταχωριστεί στην ΑΑΔΕ πριν τη στείλετε ξανά. Για τοπικές δοκιμές μπορείτε να περάσετε δική σας υλοποίηση fetch. Μην γράφετε στα logs κλειδιά πρόσβασης, δεδομένα παραστατικών, πλήρεις αποκρίσεις ή URL που περιέχουν παραμέτρους.
