# Οδηγός API

**Ελληνικά** | [English](/api)

## Έλεγχοι εγκυρότητας

`greek-dev-kit/validators`

Περάστε τους αριθμούς ως string για να μη χαθούν τα αρχικά μηδενικά. Οι συναρτήσεις `validate*` επιστρέφουν `boolean`. Ελέγχουν τη μορφή και, όπου προβλέπεται, τα ψηφία ελέγχου. Δεν μπορούν να επιβεβαιώσουν αν ο αριθμός έχει εκδοθεί ή σε ποιον ανήκει.

| Συνάρτηση | Περιγραφή |
| --- | --- |
| `validateAFM(value)` | Δέχεται εννιαψήφιο ΑΦΜ, προαιρετικά με πρόθεμα `EL`. |
| `normalizeAFM(value)` | Ελέγχει τον ΑΦΜ και επιστρέφει τα εννέα ψηφία χωρίς το πρόθεμα `EL`. Για άκυρο ΑΦΜ προκύπτει `RangeError`. |
| `validateAMKA(value)` | Ελέγχει τα 11 ψηφία, την εγκυρότητα της ημερομηνίας `DDMMYY` και το ψηφίο ελέγχου με τον αλγόριθμο Luhn. |
| `validateIBAN(value)` | Ελέγχει τη μορφή `BBAN` της χώρας και το ψηφίο ελέγχου με `MOD97-10`. |
| `validateGreekIBAN(value)` | Ελέγχει αποκλειστικά ελληνικά IBAN (`GR`). |
| `normalizeIBAN(value)` | Αφαιρεί τα κενά, μετατρέπει τα λατινικά γράμματα σε κεφαλαία και ελέγχει το IBAN. Για άκυρο IBAN προκύπτει `RangeError`. |
| `formatIBAN(value)` | Επιστρέφει το IBAN σε ομάδες τεσσάρων χαρακτήρων. Για άκυρο IBAN προκύπτει `RangeError`. |
| `validatePostalCode(value)` | Ελέγχει αν υπάρχουν πέντε ψηφία ASCII με προαιρετικό κενό μετά το τρίτο ψηφίο. |
| `formatPostalCode(value)` | Βάζει κενό μετά το τρίτο ψηφίο και διατηρεί τα αρχικά μηδενικά. Αν η μορφή είναι άκυρη, προκύπτει `RangeError`. |

### Τηλέφωνα

Δώστε δέκα ψηφία με προαιρετικό πρόθεμα `+30` ή `0030`. Ανάμεσα στα ψηφία επιτρέπεται ένα κενό ή μία παύλα.

| Συνάρτηση | Περιγραφή |
| --- | --- |
| `validateGreekPhone(value)` | Ελέγχει το μήκος και τα παρακάτω προθέματα. |
| `getGreekPhoneType(value)` | Επιστρέφει `geographic`, `mobile`, `personal`, `freephone`, `shared-cost` ή `undefined`. |
| `normalizeGreekPhone(value)` | Επιστρέφει `+30` και δέκα συνεχόμενα ψηφία. |
| `formatGreekPhone(value)` | Προσθέτει `+30` και χωρίζει τα ψηφία σε ομάδες των 3, 3 και 4. |

Υποστηρίζονται τα προθέματα `2` (σταθερά), `70` (προσωπικοί αριθμοί), `800` (δωρεάν κλήση), `801` (μεριζόμενο κόστος) και `685` έως `689`, `690`, `691`, `693` έως `695` και `697` έως `699` (κινητά). Για άλλους αριθμούς, η κανονικοποίηση και η μορφοποίηση προκαλούν `RangeError`.

### Διαβατήρια, πινακίδες και ΓΕΜΗ

| Συνάρτηση | Περιγραφή |
| --- | --- |
| `validateGreekPassport(value)` | Δύο κεφαλαία λατινικά γράμματα και επτά ψηφία. |
| `validateGreekLicensePlate(value)` | Τρία κοινά κεφαλαία γράμματα των δύο αλφαβήτων, όλα ελληνικά ή όλα λατινικά, προαιρετική παύλα και αριθμός από 1000 έως 9999. Δεν ελέγχει ειδικές πινακίδες ή περιοχές έκδοσης. |
| `validateGEMI(value)` | Ελέγχει αν ο αριθμός έχει δώδεκα ψηφία. |
| `formatGEMI(value)` | Προσθέτει το πρόθεμα `ELGEMI`. Αν ο αριθμός είναι άκυρος, προκύπτει `RangeError`. |

## Κείμενο

`greek-dev-kit/text`

| Συνάρτηση | Περιγραφή |
| --- | --- |
| `toGreeklish(value, mode?)` | Μετατρέπει ελληνικούς χαρακτήρες σε λατινικούς. Η προεπιλογή `standard` προσεγγίζει το ΕΛΟΤ 743. Για ανεπίσημη μεταγραφή επιλέξτε `informal`. |
| `fromGreeklish(value)` | Μετατρέπει Greeklish σε ελληνικούς χαρακτήρες κατά προσέγγιση. Δεν μπορεί να ανακτήσει με βεβαιότητα το αρχικό κείμενο. |
| `removeAccents(value)` | Αποσύνθεση Unicode και αφαίρεση συνδυαστικών σημείων, συμπεριλαμβανομένων των διαλυτικών. |
| `normalizeGreek(value)` | Αφαίρεση τόνων, μετατροπή σε πεζά, αντικατάσταση του τελικού ς με σ και σύμπτυξη διαδοχικών κενών. |
| `containsGreek(value)` | `true` όταν υπάρχει τουλάχιστον ένας χαρακτήρας ελληνικής γραφής. |
| `isGreek(value)` | `true` όταν υπάρχει ελληνική γραφή και όλα τα γράμματα είναι ελληνικά. |

```ts
import { normalizeGreek, toGreeklish } from 'greek-dev-kit/text';

const key = normalizeGreek('Θεσσαλονίκης');
const city = toGreeklish('Θεσσαλονίκη');
```

Η τιμή του `key` είναι `'θεσσαλονικησ'`, επειδή η `normalizeGreek` μετατρέπει το `ς` σε `σ`. Το `city` είναι `'Thessaloniki'`. Με κεφαλαία, το `ΘΕΣΣΑΛΟΝΙΚΗ` γίνεται `THESSALONIKI`.

Στη λειτουργία `standard`, το `μπ` γίνεται `b` στην αρχή και στο τέλος της λέξης και `mp` στη μέση. Για παράδειγμα, το `κλαμπ` γίνεται `klab`. Στα `αυ`, `ευ`, `ηυ` και `ου`, αν τονίζεται το πρώτο φωνήεν ή το δεύτερο έχει διαλυτικά, τα γράμματα μεταγράφονται χωριστά. Η `toGreeklish` διατηρεί το υπόλοιπο κείμενο στην αρχική του μορφή Unicode.

### Γραφή και αναζήτηση

- Οι `toGreekUpperCase`, `toGreekLowerCase` και `toGreekTitleCase` αλλάζουν μόνο τα ελληνικά γράμματα. Η `getGreekInitials` κρατά το αρχικό κάθε λέξης.
- Οι `compareGreek(a, b, options?)` και `sortGreek(values, options?)` χρησιμοποιούν την ελληνική αλφαβητική σειρά. Η δεύτερη επιστρέφει νέο πίνακα. Η `equalsGreek` αγνοεί από προεπιλογή τους τόνους και τη διάκριση πεζών και κεφαλαίων. Οι επιλογές είναι `sensitivity`, `numeric` και `ignorePunctuation`.
- Η `sanitizeGreekText` ενοποιεί τα κενά και τα εισαγωγικά. Η `detectMixedAlphabet` επιστρέφει λέξεις που περιέχουν ελληνικά και λατινικά γράμματα. Η `slugifyGreek` παράγει πεζό κείμενο ASCII για URL.
- Η `convertKeyboardLayout('kalhm;era')` επιστρέφει `καλημέρα`. Για την αντίστροφη μετατροπή δώστε `'en'` ως δεύτερο όρισμα. Υποστηρίζονται τα γράμματα, ο τόνος και τα διαλυτικά του ελληνικού πληκτρολογίου QWERTY. Η αντιστοίχιση των σημείων στίξης δεν είναι πάντα μονοσήμαντη.
- Η `numberToGreekWords(value, gender?)` γράφει ολογράφως ακεραίους έως 12 ψηφίων. Δέχεται `neuter` (προεπιλογή), `masculine` ή `feminine`. Η `formatGreekOrdinal(1, 'feminine')` επιστρέφει `1η`. Αν δεν ορίσετε γένος, η `formatGreekOrdinal` χρησιμοποιεί το αρσενικό.

## ΦΠΑ και χρηματικά ποσά

`greek-dev-kit/finance`

Για να υπολογίσετε τον ΦΠΑ, περάστε το ποσό ως string, π.χ. `'19.99'`, ώστε να διατηρήσετε την ακρίβειά του. Μπορείτε επίσης να δώσετε έναν πεπερασμένο αριθμό. Οι συντελεστές δίνονται ως ποσοστά (`24` για 24%). Για διορθωτικές εγγραφές μπορείτε να δώσετε αρνητικά ποσά.

Οι υπολογισμοί γίνονται με `BigInt`. Σε κάθε γραμμή στρογγυλοποιείται πρώτα το αρχικό ποσό σε λεπτά και έπειτα ο ΦΠΑ. Στο μισό λεπτό η στρογγυλοποίηση γίνεται προς τα πάνω για θετικά ποσά και προς τα κάτω για αρνητικά. Τα αποτελέσματα επιστρέφονται ως δεκαδικά string.

Οι συναρτήσεις υπολογισμού ΦΠΑ δέχονται έως 100 ψηφία ανά τιμή, με τελεία ως υποδιαστολή. Η εκθετική γραφή, οι μη έγκυρες τιμές και οι αρνητικοί συντελεστές προκαλούν `RangeError`.

| Συνάρτηση | Περιγραφή |
| --- | --- |
| `calculateVAT(net, rate?)` | Επιστρέφει `{ net, vat, gross, rate }`, με προεπιλογή 24%. |
| `calculateVATTotals(lines)` | Δέχεται γραμμές με `net` και `rate`. Στρογγυλοποιεί ανά γραμμή όπως η `calculateVAT` και επιστρέφει τα αθροίσματα `net`, `vat` και `gross` ως δεκαδικά string. Για κενή λίστα επιστρέφει `'0.00'` σε κάθε πεδίο. |
| `calculateVATByRate(lines)` | Επιστρέφει έναν πίνακα `VATBreakdown` με τα σύνολα ανά συντελεστή, με τη σειρά που εμφανίζονται οι συντελεστές. Οι τιμές 24 και `"24.00"` ανήκουν στην ίδια ομάδα με `rate: '24'`. Για κενή είσοδο επιστρέφει `[]`. |
| `addVAT(net, rate?)` | Επιστρέφει το ποσό με ΦΠΑ ως δεκαδική συμβολοσειρά. |
| `removeVAT(gross, rate?)` | Υπολογίζει την καθαρή αξία και τον ΦΠΑ από το συνολικό ποσό. |
| `getVATRates(region?, effectiveDate?)` | Επιστρέφει τους καταγεγραμμένους συντελεστές για `mainland` ή `eligible-island`, για ημερομηνίες από 2026-01-01 έως 2026-12-12. |
| `formatCurrency(amount, currency?, locale?)` | Δέχεται number, `bigint` ή δεκαδικό string. Η `Intl.NumberFormat` μορφοποιεί το ποσό με βάση το νόμισμα και τη γλώσσα. Προεπιλογές `EUR` και `el-GR`. |

```ts
import { calculateVATTotals } from 'greek-dev-kit/finance';

const totals = calculateVATTotals([
  { net: '10.00', rate: 24 },
  { net: '5.00', rate: 13 }
]);
```

Στο παράδειγμα, η `calculateVATTotals` επιστρέφει `{ net: '15.00', vat: '3.05', gross: '18.05' }`.

Η `calculateVATByRate` αθροίζει τα ήδη στρογγυλοποιημένα ποσά κάθε γραμμής. Για να διατηρήσετε την ακρίβεια, περάστε το `gross` απευθείας στη `formatCurrency` σε περιβάλλον με υποστήριξη δεκαδικών string στην `Intl.NumberFormat` (ECMA-402).

Η `getVATRates()` ισοδυναμεί με `getVATRates('mainland', '2026-01-01')`. Επιλέξτε `'eligible-island'` αφού ελέγξετε ότι η συναλλαγή υπάγεται στον μειωμένο νησιωτικό συντελεστή. Η εφαρμογή σας χειρίζεται τις απαλλαγές, τα ειδικά καθεστώτα και τη στρογγυλοποίηση στο σύνολο του παραστατικού.

### Ποσά και παραστατικά

Η `parseGreekNumber('1.234,56')` επιστρέφει `'1234.56'`. Η `parseCurrency` δέχεται επιπλέον `EUR` ή € πριν ή μετά το ποσό. Η `formatGreekNumber(value, places?)` διαχωρίζει τις χιλιάδες και διατηρεί τα δεκαδικά ψηφία αν δεν ορίσετε ακρίβεια. Η `amountToGreekWords` γράφει ολογράφως ευρώ και λεπτά για ποσά με απόλυτη τιμή κάτω από ένα τρισεκατομμύριο ευρώ.

Η `toMinorUnits` επιστρέφει `bigint` και η `fromMinorUnits` δεκαδικό string. Η προεπιλογή είναι δύο δεκαδικά ψηφία. Η `roundAmount(value, places?, mode?)` δέχεται 0 έως 100 δεκαδικά ψηφία και επιλογές `half-away` (προεπιλογή), `half-even` και `truncate`.

| Συνάρτηση | Περιγραφή |
| --- | --- |
| `calculateDiscount(price, value, kind?)` | Επιστρέφει `original`, `discount` και `total`. Η έκπτωση δίνεται ως ποσοστό (`percent`, προεπιλογή) ή ποσό (`fixed`). |
| `calculateMarkup(cost, rate)` | Προσθέτει ποσοστό στο κόστος και επιστρέφει την τιμή πώλησης. |
| `calculateMargin(cost, price)` | Υπολογίζει το κέρδος ως ποσοστό της τιμής πώλησης. Η τιμή πρέπει να είναι θετική. |
| `calculateWithholdingTax(base, rate)` | Στρογγυλοποιεί τη βάση σε λεπτά πριν υπολογίσει την παρακράτηση με τον συντελεστή που δώσατε. |
| `calculatePricePerUnit(amount, quantity, places?)` | Διαιρεί με θετική ποσότητα και στρογγυλοποιεί μόνο το αποτέλεσμα, από προεπιλογή σε δύο δεκαδικά ψηφία. |
| `calculateInvoiceTotals(lines, deductions?)` | Αφαιρεί την έκπτωση `discount: { kind, value }` πριν από τον ΦΠΑ κάθε γραμμής και τις κρατήσεις μετά τον ΦΠΑ. Επιστρέφει `net`, `vat`, `gross`, `discount`, `deductions` και `payable`. |
| `allocateAmount(amount, weights)` | Κατανέμει τα λεπτά με μη αρνητικά βάρη τύπου `bigint`. Τα επιπλέον λεπτά δίνονται στα μεγαλύτερα υπόλοιπα. Σε ισοβαθμία τηρείται η σειρά εισόδου. |
| `splitInstallments(amount, count)` | Χωρίζει το ποσό σε έως 100.000 δόσεις. Τα επιπλέον λεπτά μοιράζονται στις πρώτες δόσεις. |

Η `splitInstallments('100.00', 3)` επιστρέφει `['33.34', '33.33', '33.33']`.

## Ημερολόγιο

`greek-dev-kit/calendar`

Οι ημερομηνίες δίνονται σε μορφή ISO `YYYY-MM-DD`, χωρίς ώρα ή ζώνη ώρας. Η ημερομηνία του ορθόδοξου Πάσχα υπολογίζεται με βάση το Ιουλιανό ημερολόγιο και μετατρέπεται στο Γρηγοριανό. Η βιβλιοθήκη εφαρμόζει τους σημερινούς κανόνες για τις αργίες ακόμη κι αν επιλέξετε παλαιότερο έτος.

| Συνάρτηση | Περιγραφή |
| --- | --- |
| `getOrthodoxEaster(year)` | Γρηγοριανή ημερομηνία ως συμβολοσειρά. |
| `getFixedHolidays(year, language?)` | Σταθερές εθνικές αργίες, εκτός Πρωτομαγιάς. |
| `getMovableHolidays(year, language?)` | Αργίες και εορτές που σχετίζονται με το Πάσχα. |
| `getHolidays(year, options?)` | Λίστα αργιών σε χρονολογική σειρά, μαζί με την Πρωτομαγιά και τυχόν τοπικές αργίες που έχετε ορίσει. |
| `isHoliday(date, options?)` | `true` για γνωστή αργία ή εορτή, εξαιρουμένων των εκκρεμών ημερομηνιών. |
| `isWorkingDay(date, options?)` | Ελέγχει αν η ημερομηνία είναι εργάσιμη, με βάση τις ρυθμίσεις για τα Σαββατοκύριακα και τις αργίες. |
| `getWorkingDays(start, end, options?)` | Επιστρέφει τις εργάσιμες ημερομηνίες στο διάστημα, μαζί με την πρώτη και την τελευταία αν είναι εργάσιμες. |
| `countWorkingDays(start, end, options?)` | Μετρά τις ίδιες ημέρες με τη getWorkingDays χωρίς να αποθηκεύει τη λίστα των ημερομηνιών. |
| `addWorkingDays(start, count, options?)` | Προσθέτει ή αφαιρεί εργάσιμες ημέρες χωρίς να μετρά την αρχική. Για count = 0 επιστρέφει την αρχική ημερομηνία. |

Οι συναρτήσεις ημερολογίου δέχονται έτη από το 1900 έως και το 9998. Αν το έτος είναι εκτός αυτού του εύρους, θα πάρετε `RangeError` ακόμη κι αν καλέσετε την `addWorkingDays` με `count = 0`.

Για ελληνικά ονόματα αργιών καλέστε `getHolidays(2026, { language: 'el' })`, `getFixedHolidays(2026, 'el')` ή `getMovableHolidays(2026, 'el')`. Η προεπιλογή είναι `en`. Τα ονόματα των τοπικών αργιών παραμένουν όπως τα δώσατε.

Από προεπιλογή, το Σάββατο, η Κυριακή, οι υποχρεωτικές αργίες και οι τοπικές αργίες που έχετε προσθέσει δεν θεωρούνται εργάσιμες ημέρες. Οι προαιρετικές αργίες και οι θρησκευτικές εορτές δεν εξαιρούνται αυτόματα. Μπορείτε να αλλάξετε τις κατηγορίες με `excludedKinds`.

Με το `labourDayTransfers` ορίζετε τις επίσημες μεταφορές της Πρωτομαγιάς ανά έτος. Αν η ημερομηνία μεταφοράς δεν είναι γνωστή, η αργία σημειώνεται ως `pending`. Για τις τοπικές αργίες χρησιμοποιήστε εγγραφές με `date`, `name` και `kind`.

```ts
import { getWorkingDays } from 'greek-dev-kit/calendar';

getWorkingDays('2026-04-10', '2026-04-15', {
  excludedKinds: ['mandatory', 'optional', 'religious', 'regional']
});
```

### Ημερομηνίες και προθεσμίες

| Συνάρτηση | Περιγραφή |
| --- | --- |
| `parseGreekDate(value)` | Δέχεται ημέρα, μήνα και τετραψήφιο έτος με διαχωριστικό `/`, `.` ή `-` και επιστρέφει ημερομηνία ISO. |
| `formatGreekDate(iso, weekday?)` | Δώστε `true` για να εμφανιστεί και η ημέρα της εβδομάδας. |
| `formatGreekDateTime(instant)` | Εμφανίζει την ημερομηνία και την ώρα Ελλάδας (`Europe/Athens`). Δέχεται `Date` ή χρόνο Unix σε χιλιοστά του δευτερολέπτου. |
| `getGreekMonthName(month, form?)` | Οι μήνες αριθμούνται από το 1 έως το 12. Για τον πρώτο μήνα επιστρέφει `Ιανουάριος` ή `Ιανουαρίου` με την επιλογή `'genitive'`. |
| `getGreekWeekdayName(day, style?)` | Η Κυριακή αντιστοιχεί στο `0`. Επιλέξτε `long` ή `short`. |

Η `getHolidaysBetween(start, end, options?)` περιλαμβάνει τα δύο άκρα και τις εκκρεμείς αργίες. Οι `getNextHoliday`, `getNextWorkingDay` και `getPreviousWorkingDay` εξαιρούν την αρχική ημερομηνία. Η πρώτη παραλείπει τις εκκρεμείς αργίες. Η `getLastWorkingDayOfMonth(year, month, options?)` επιστρέφει `undefined` αν δεν υπάρχει εργάσιμη ημέρα.

Η `calculateDueDate(start, days, adjustment?, options?)` προσθέτει ημερολογιακές ημέρες. Αν η προθεσμία λήγει σε μη εργάσιμη ημέρα, μπορείτε να την αφήσετε ως έχει ή να τη μεταφέρετε στην επόμενη ή προηγούμενη εργάσιμη (`none`, `next`, `previous`). Η `getTaxQuarter` επιστρέφει έτος, ημερολογιακό τρίμηνο και ημερομηνίες έναρξης και λήξης.

Δώστε εγγραφές με `date` και `name` στις `getBankHolidays(year, records)` και `getNameDays(date, records)`. Επιστρέφουν αντίστοιχα ταξινομημένες αργίες και ονόματα χωρίς διπλότυπα.

## Διευθύνσεις

`greek-dev-kit/addresses`

Η βιβλιοθήκη δεν περιλαμβάνει βάση ταχυδρομικών κωδίκων. Φορτώστε τα δεδομένα σας πριν δημιουργήσετε τον πάροχο, καθώς η αναζήτηση ολοκληρώνεται στην ίδια κλήση. Κάθε εγγραφή χρειάζεται `postalCode` και `city`. Τα `street`, `region` και `aliases` είναι προαιρετικά.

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
| `InMemoryAddressProvider(records)` | Δημιουργεί ευρετήρια για ακριβείς αναζητήσεις ταχυδρομικού κώδικα και πόλης και προϋπολογίζει όρους αναζήτησης. |
| `searchPostalCode(query, provider, options?)` | Επιστρέφει τις διευθύνσεις που ταιριάζουν στην αναζήτησή σας. |
| `autocompleteAddress(query, provider, options?)` | Αναζήτηση όρων με κατάταξη αποτελεσμάτων. Το `InMemoryAddressProvider` επιστρέφει έως 20 αποτελέσματα από προεπιλογή. |
| `normalizeAddress(value)` | Παράγει κανονικοποιημένη συμβολοσειρά αναζήτησης, όχι επίσημη ταχυδρομική διεύθυνση. |
| `normalizePostalCode(value)` | Επιστρέφει πέντε συνεχόμενα ψηφία ή προκαλεί `RangeError`. |
| `getPostalCodesByCity(city, provider)` | Επιστρέφει ταξινομημένους πενταψήφιους κώδικες χωρίς κενά ή διπλότυπα. Άκυρος κώδικας από τον πάροχο προκαλεί `RangeError`. |
| `getCitiesByPostalCode(code, provider)` | Ταξινομημένα ονόματα πόλεων χωρίς διπλότυπα. |

Στον `InMemoryAddressProvider`, οι αναζητήσεις `00123` και `001 23` αντιστοιχούν στον ίδιο ταχυδρομικό κώδικα. Αν προσθέσετε όνομα πόλης ή οδού, η αναζήτηση περιορίζεται στις εγγραφές με αυτόν τον κώδικα.

Αν γράψετε δικό σας πάροχο, υλοποιήστε τις μεθόδους `search`, `byPostalCode` και `byCity`. Χρησιμοποιήστε `aliases` για εναλλακτικές μεταγραφές και ορθογραφίες.

Με `fuzzy: true` ο πάροχος στη μνήμη επιτρέπει μία εισαγωγή, διαγραφή ή αντικατάσταση χαρακτήρα σε λέξεις τουλάχιστον τεσσάρων χαρακτήρων χωρίς ψηφία.

Οι `parseAddress` και `formatAddress` υποστηρίζουν μία γραμμή όπως `Οδός Δείγματος 12Α, 001 23 Πόλη`. Η `normalizeStreet` αναπτύσσει τις συντομογραφίες Οδ., Λ. και Λεωφ. για αναζήτηση. Η `equalsAddress` συγκρίνει τα τέσσερα πεδία μετά την κανονικοποίηση. Η `searchSettlements(query, records)` αναζητά οικισμούς στα δεδομένα σας με κριτήρια name, municipality, `regionalUnit`, region, island ή `areaCode`.

## Τραπεζικές συναλλαγές

`greek-dev-kit/banking`

Οι `parseGreekIBAN` και `createGreekIBAN` χρησιμοποιούν string για τον κωδικό τράπεζας (`bankCode`, 3 ψηφία), τον κωδικό καταστήματος (`branchCode`, 4 ψηφία) και τον λογαριασμό (`accountNumber`, 16 αλφαριθμητικοί χαρακτήρες).

Η `getBankByIBAN(iban, banks)` αναζητά στα δεδομένα σας την τράπεζα με την επωνυμία και το BIC της. Αν δεν υπάρχει εγγραφή επιστρέφει `undefined`, ενώ αν υπάρχουν πολλές προκύπτει `RangeError`.

Η `generateRFPaymentCode` δέχεται 1 έως 21 λατινικά γράμματα ASCII ή ψηφία. Οι `validateRFPaymentCode`, `normalizeRFPaymentCode` και `formatRFPaymentCode` ελέγχουν τον πλήρη κωδικό, αφαιρούν τα κενά ή τον χωρίζουν σε ομάδες. Η `matchesPayment` συγκρίνει ποσά και έγκυρους κωδικούς RF. Η `validatePaymentAmount` δέχεται θετικά ποσά σε ευρώ έως 999999999.99 με το πολύ δύο δεκαδικά ψηφία.

Η `createEPCPayload` δέχεται `beneficiary`, ελληνικό `iban`, `amount`, προαιρετικό `bic` και ένα από τα `reference` ή `message`. Επιστρέφει κείμενο UTF-8 έως 331 bytes για κωδικό QR. Δεν εκτελεί πληρωμή.

## Επιχειρήσεις

`greek-dev-kit/business`

| Συνάρτηση | Περιγραφή |
| --- | --- |
| `getLegalForm(name)` | Αναγνωρίζει τις καταλήξεις ΑΕ, ΟΕ, ΕΕ, ΕΠΕ και ΙΚΕ, με ή χωρίς κενά και τελείες. Διαφορετικά επιστρέφει `undefined`. |
| `normalizeCompanyName(name)` | Κανονικοποιεί την επωνυμία και διατηρεί τη νομική μορφή με κεφαλαία αν την αναγνωρίζει. |
| `equalsCompanyName(a, b)` | Συγκρίνει τις επωνυμίες μετά την κανονικοποίηση. |
| `formatGreekVATNumber(afm)` | Ελέγχει τον ΑΦΜ και προσθέτει το πρόθεμα `EL`. |
| `lookupKAD(code, activities)` | Επιστρέφει την εγγραφή του ΚΑΔ ή `undefined`. |
| `validateKAD(code, activities)` | Ελέγχει αν η λίστα σας περιλαμβάνει τον ΚΑΔ. |
| `lookupDOY(code, offices)` | Επιστρέφει την εγγραφή της ΔΟΥ ή `undefined`. |

Δώστε `code` και `description` για κάθε ΚΑΔ και ΔΟΥ. Η αναζήτηση απαιτεί ακριβή αντιστοιχία του κωδικού.

## Προσωπικά δεδομένα

`greek-dev-kit/privacy`

| Συνάρτηση | Τι παραμένει ορατό |
| --- | --- |
| `maskAFM(value)`, `maskPhone(value)` | Τα τρία τελευταία ψηφία. |
| `maskAMKA(value)` | Τα δύο τελευταία ψηφία. |
| `maskIBAN(value)` | Ο κωδικός χώρας και οι τέσσερις τελευταίοι χαρακτήρες. |
| `maskEmail(value)` | Το domain μετά το `***@`. |
| `maskIdentityCard(value)` | Οι δύο τελευταίοι χαρακτήρες. Δέχεται 6 έως 20 γράμματα ή ψηφία αφού αφαιρέσει κενά και παύλες. Δεν ελέγχει την εγκυρότητα της ταυτότητας. |

Η `detectSensitiveFields` επιστρέφει τις κατηγορίες πιθανών ευρημάτων. Η `redactGreekIdentifiers` αντικαθιστά μοτίβα email, ελληνικού IBAN, τηλεφώνου, ΑΜΚΑ και ΑΦΜ με ετικέτες. Ελέγξτε το αποτέλεσμα πριν το κοινοποιήσετε, καθώς ενδέχεται να υπάρχουν παραλείψεις ή λανθασμένες αντιστοιχίσεις.

## Ανταλλαγή αρχείων

`greek-dev-kit/interchange`

Υποστηρίζονται οι κωδικοποιήσεις `utf-8`, `windows-1253` και `iso-8859-7`.

| Συνάρτηση | Περιγραφή |
| --- | --- |
| `decodeGreekText(bytes, encoding)` | Μετατρέπει `Uint8Array` σε κείμενο με `TextDecoder`. |
| `encodeGreekText(value, encoding, bom?)` | Επιστρέφει `Uint8Array`. Το προαιρετικό BOM υποστηρίζεται μόνο για UTF-8. Αν κάποιος χαρακτήρας δεν μπορεί να κωδικοποιηθεί, προκύπτει σφάλμα. |
| `convertGreekEncoding(bytes, from, to)` | Μετατρέπει τα δεδομένα από τη μία κωδικοποίηση στην άλλη. |
| `parseGreekCSV(value, delimiter?)` | Επιστρέφει πίνακα γραμμών με πεδία τύπου string. |
| `formatGreekCSV(rows, delimiter?, escapeFormulas?)` | Επιστρέφει κείμενο CSV. Από προεπιλογή προσθέτει απόστροφο πριν από πιθανούς τύπους. |
| `normalizeColumnName(value)` | Δημιουργεί κλειδί με πεζά γράμματα. |
| `sanitizeFilename(value)` | Αντικαθιστά τους δεσμευμένους χαρακτήρες. |
| `formatFixedWidth(values, widths)` | Συμπληρώνει τα πεδία με κενά. Το πλάτος μετριέται σε κωδικά σημεία Unicode. |

Και οι δύο συναρτήσεις CSV χρησιμοποιούν ως διαχωριστικό το `;`. Η εξαγωγή προσθέτει απόστροφο ακόμη και πριν από αρνητικούς αριθμούς. Ορίστε `escapeFormulas` σε `false` μόνο για δεδομένα που εμπιστεύεστε.

## Αναζήτηση σε μητρώα

`greek-dev-kit/registries` (Node.js)

Η `lookupGEMI(number, apiKey, options?)` αναζητά επιχείρηση με τον δωδεκαψήφιο αριθμό ΓΕΜΗ. Επιστρέφει τον αριθμό ως string στο `arGemi` και την ελληνική επωνυμία στο `coNameEl`.

Η `verifyGreekVAT(afm, options?)` ελέγχει ελληνικό ΑΦΜ μέσω VIES και επιστρέφει `valid` και `requestDate`.

Κάθε κλήση διαβιβάζει τον αριθμό στο αντίστοιχο μητρώο. Κρατήστε το κλειδί στον server.

Μπορείτε να περάσετε τη δική σας υλοποίηση της `fetch` και ένα `AbortSignal` στην επιλογή `signal`. Το αίτημα λήγει μετά από 30 δευτερόλεπτα. Το `Promise` απορρίπτεται αν προκύψει σφάλμα HTTP ή αν η απάντηση έχει απρόσμενη μορφή ή ξεπερνά τα 4 MiB. Αν το αίτημα αποτύχει, δεν μπορείτε να συμπεράνετε αν ο αριθμός είναι έγκυρος.

## myDATA

`greek-dev-kit/mydata` (Node.js)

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

### Προετοιμασία XML τοπικά

| Συνάρτηση | Περιγραφή |
| --- | --- |
| `invoicesDocument(invoices)` | Δέχεται πίνακα `MyDataInvoice` με τουλάχιστον ένα παραστατικό και επιστρέφει δέντρο `XmlElement` με ρίζα `InvoicesDoc`. |
| `incomeClassificationDocument(entries)` | Δέχεται πίνακα `MyDataIncomeClassification` ή πίνακα `XmlElement` και δημιουργεί το `IncomeClassificationsDoc`. |
| `expenseClassificationDocument(entries)` | Δέχεται πίνακα `MyDataExpenseClassification` ή πίνακα `XmlElement` και δημιουργεί το `ExpensesClassificationsDoc`. |
| `paymentMethodsDocument(entries)` | Δημιουργεί το `PaymentMethodsDoc` τοπικά από πίνακα `MyDataPayment`. |
| `serializeMyDataDocument(input)` | Ελέγχει XML ή δέντρο `XmlElement` και επιστρέφει XML χωρίς να το στείλει στην ΑΑΔΕ. |
| `serializeXml(element)` | Μετατρέπει ένα δέντρο `XmlElement` σε XML με τη σωστή σειρά στοιχείων και κάνει escaping στους ειδικούς χαρακτήρες. |
| `parseXml(xml)` | Μετατρέπει XML σε αντικείμενο με τιμές string και αφαιρεί τα προθέματα XML namespace. |

Για να ετοιμάσετε το XML τοπικά, χρησιμοποιήστε τα ονόματα πεδίων του XSD. Οι απλές τιμές είναι string, ακόμη και για ποσά, ημερομηνίες και MARK. Τα επαναλαμβανόμενα στοιχεία δίνονται ως πίνακες. Κάθε παραστατικό χρειάζεται `invoiceHeader`, τουλάχιστον μία γραμμή `invoiceDetails` και `invoiceSummary`.

```ts
import { invoicesDocument, serializeMyDataDocument } from 'greek-dev-kit/mydata';
import type { MyDataInvoice } from 'greek-dev-kit/mydata';

function invoiceXml(invoice: MyDataInvoice): string {
  return serializeMyDataDocument(invoicesDocument([invoice]));
}
```

Το `invoiceMark` είναι υποχρεωτικό σε κάθε εγγραφή χαρακτηρισμού. Δώστε είτε `transactionMode` (`'1'` ή `'2'`) είτε τις γραμμές στο `invoicesIncomeClassificationDetails` για έσοδα ή στο `invoicesExpensesClassificationDetails` για έξοδα.

Πριν από την αποστολή παραστατικών και χαρακτηρισμών, ο client ελέγχει τα XML namespaces, τη σειρά και το πλήθος των στοιχείων, τα υποχρεωτικά πεδία και επιμέρους τιμές. Μη αποδεκτό XML προκαλεί `MyDataError` τύπου `xml`.

Δώστε μη κενά πεδία κειμένου, ημερομηνίες `YYYY-MM-DD`, ώρες `HH:mm:ss` χωρίς ζώνη ώρας και μη αρνητικά ποσά με έως δύο δεκαδικά ψηφία. Παραλείψτε το πεδίο μόνο για ανάγνωση `deliveryLifecycle`.

Οι έλεγχοι δεν καλύπτουν όλους τους κωδικούς χωρών, νομισμάτων και χαρακτηρισμών, τη συμφωνία των συνόλων ή τους κανόνες ανά τύπο παραστατικού. Η `serializeXml` παραμένει γενική συνάρτηση χωρίς έλεγχο του σχήματος.

Για κάθε πληρωμή δώστε `invoiceMark`, `paymentMethodDetails`, `totalGrossValue` και προαιρετικά `entityVatNumber`. Τουλάχιστον μία γραμμή πρέπει να έχει `type: '7'` (POS). Το άθροισμα των ποσών πρέπει να ισούται με τη συνολική αξία του παραστατικού. Το `totalGrossValue` χρησιμοποιείται μόνο για τον τοπικό έλεγχο και δεν αποστέλλεται.

### Διαβίβαση και ακύρωση

| Μέθοδος του `MyDataClient` | Περιγραφή |
| --- | --- |
| `sendInvoices(document)` | POST `InvoicesDoc`. Επιστρέφει επιμέρους καταστάσεις και `allSuccessful`. |
| `cancelInvoice(mark, entityVatNumber?)` | Ακυρώνει παραστατικό με βάση το MARK. |
| `sendIncomeClassification(document)` | POST `IncomeClassificationsDoc`. |
| `sendExpensesClassification(document)` | POST `ExpensesClassificationsDoc`. |
| `sendPaymentsMethod(entries)` | Στέλνει τους τρόπους πληρωμής και επιστρέφει την κατάσταση κάθε εγγραφής. |

Το `allSuccessful` είναι `true` μόνο αν κάθε εγγραφή έχει `statusCode` ίσο με `Success` και δεν περιέχει σφάλματα. Το `paymentMethodMark` επιστρέφεται ως string όταν υπάρχει. Ελλιπή στοιχεία σφάλματος ή άκυρο MARK στην απόκριση υποβολής προκαλούν `MyDataError` τύπου `xml`.

### Λήψη παραστατικών

| Μέθοδος του `MyDataClient` | Περιγραφή |
| --- | --- |
| `requestDocs(query)` | Ζητά τα παραστατικά που λάβατε μετά το συγκεκριμένο MARK. Επιστρέφει λίστες και προαιρετικά στοιχεία για την επόμενη σελίδα αποτελεσμάτων. |
| `requestTransmittedDocs(query)` | Ζητά τα παραστατικά που διαβιβάσατε μετά το συγκεκριμένο MARK. |
| `iterateDocs(query)` | Επιστρέφει τις σελίδες των παραστατικών που έχετε λάβει, μία κάθε φορά. |
| `iterateTransmittedDocs(query)` | Επιστρέφει τις σελίδες των παραστατικών που έχετε διαβιβάσει, μία κάθε φορά. |

Τα MARK δίνονται ως string ώστε να μην προκύπτει απώλεια ακρίβειας σε μεγάλους ακεραίους. Η παράμετρος `mark` είναι υποχρεωτική (χρησιμοποιήστε `'0'` για την πρώτη ανάκτηση). Υποστηρίζονται επίσης `dateFrom`, `dateTo`, `entityVatNumber`, `receiverVatNumber`, `invType`, `maxMark` και τα δύο κλειδιά για τη σελιδοποίηση.

Ο client δέχεται `dateFrom` και `dateTo` σε μορφή `DD/MM/YYYY`. Με μία μόνο ημερομηνία η αναζήτηση αφορά τη συγκεκριμένη ημέρα. Αν κάποια ημερομηνία δεν είναι έγκυρη ή η αρχική ημερομηνία είναι μεταγενέστερη της τελικής, ο client σταματά με `RangeError` πριν στείλει το αίτημα.

Η [ΑΑΔΕ, ERP API 2.0.2, §§ 4.2.6 και 4.2.7](https://www.aade.gr/sites/default/files/2026-09/myDATA%20API%20Documentation%20v2.0.2_official_erp_1.pdf) περιγράφει τη σελιδοποίηση των δύο μεθόδων. Με `for await...of` κάθε επανάληψη ζητά μία σελίδα `MyDataDocuments` με τα αρχικά φίλτρα. Με `break` σταματάτε τη λήψη.

Για να συνεχίσετε αργότερα, περάστε και τα δύο κλειδιά του `continuationToken` μαζί με τα ίδια φίλτρα. Αν δώσετε μόνο ένα κλειδί ή κενή τιμή, προκύπτει `RangeError`. Αν η ΑΑΔΕ επιστρέψει ελλιπή ή επαναλαμβανόμενα κλειδιά, η λήψη σταματά με `MyDataError` τύπου `xml`.

### Αναφορές και δελτία αποστολής

| Μέθοδος του `MyDataClient` | Περιγραφή |
| --- | --- |
| `requestMyIncome(query)`, `requestMyExpenses(query)` | Επιστρέφουν το περιεχόμενο του `RequestedBookInfo`. Προαιρετικά φίλτρα `counterVatNumber` και `invType`. |
| `requestVatInfo(query), requestE3Info(query)` | Επιστρέφουν το περιεχόμενο του `RequestedVatInfo` ή `RequestedE3Info`. Με `groupedPerDay` ενεργό δεν επιτρέπονται κλειδιά σελιδοποίησης. |
| `getDeliveryNoteStatus(query)` | Δέχεται mark και προαιρετικό `issuerVatNumber` ή μόνο `qrUrl` με HTTPS. Επιστρέφει `invoiceMark`, status, `dispatchTimestamp` και `lifecycleHistory`. |

Οι τέσσερις αναφορές απαιτούν `dateFrom` και `dateTo` σε μορφή `DD/MM/YYYY`. Δέχονται προαιρετικά `entityVatNumber` και ζεύγος κλειδιών σελιδοποίησης. Κάθε κλήση επιστρέφει μία σελίδα ως `XmlObject` με τιμές string.

Για το δελτίο αποστολής με MARK, αν δεν είστε ο εκδότης, δώστε και το ΑΦΜ του εκδότη.

### Σφάλματα και διακοπή αιτήματος

Η επιλογή `signal` στον `MyDataClient` αφορά όλες τις κλήσεις του. Η ακύρωση προκαλεί `MyDataError` τύπου `aborted`.

Ελέγχετε το αποτέλεσμα κάθε παραστατικού, καθώς μια υποβολή μπορεί να έχει πετύχει μόνο εν μέρει. Το `MyDataError` καλύπτει σφάλματα δικτύου, HTTP, rate limiting, timeout, XML και υπέρβασης του μέγιστου μεγέθους απόκρισης. Η τιμή `Retry-After` είναι διαθέσιμη χωρίς αυτόματη επανάληψη του αιτήματος. Μετά από timeout, διακοπή αιτήματος ή σφάλμα δικτύου, ελέγξτε τι καταχώρισε η ΑΑΔΕ πριν επαναλάβετε την υποβολή.

Για τοπικές δοκιμές μπορείτε να περάσετε δική σας υλοποίηση fetch. Μην γράφετε στα logs κλειδιά πρόσβασης, δεδομένα παραστατικών, πλήρεις αποκρίσεις ή URL που περιέχουν παραμέτρους.
