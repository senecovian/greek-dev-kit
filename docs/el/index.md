# Greek Dev Kit

**Ελληνικά** | [English](/)

Το Greek Dev Kit είναι μια βιβλιοθήκη TypeScript για εφαρμογές που απευθύνονται στην ελληνική αγορά. Μπορείτε να ελέγξετε ΑΦΜ, ΑΜΚΑ και IBAN, να επεξεργαστείτε ελληνικό κείμενο και να υπολογίσετε ΦΠΑ ή εργάσιμες ημέρες.

## Λήψη και εγκατάσταση

Το Greek Dev Kit διατίθεται αποκλειστικά μέσω [GitHub](https://github.com/senecovian/greek-dev-kit). Κατεβάστε και αποσυμπιέστε το [ZIP](https://github.com/senecovian/greek-dev-kit/archive/refs/heads/main.zip) ή κάντε clone το αποθετήριο.

```sh
git clone --branch main https://github.com/senecovian/greek-dev-kit.git
cd greek-dev-kit
```

Για το τοπικό build χρειάζεστε Node.js 22.12 ή νεότερη έκδοση. Ακολουθήστε τις [οδηγίες για το build και την εγκατάσταση σε άλλη εφαρμογή](https://github.com/senecovian/greek-dev-kit/blob/main/CONTRIBUTING.md).

## Παράδειγμα υπολογισμού ΦΠΑ

```ts
import { calculateVAT, parseGreekNumber } from 'greek-dev-kit/finance';

const net = parseGreekNumber('19,99');
const invoice = calculateVAT(net, 24);
```

Στα 19,99 € ο ΦΠΑ 24% είναι 4,80 € και το σύνολο 24,79 €. Η `calculateVAT` επιστρέφει τα ποσά ως string, οπότε το `invoice.vat` είναι `'4.80'` και το `invoice.gross` είναι `'24.79'`.

## Ενότητες

Οι παρακάτω ενότητες λειτουργούν τόσο στον browser όσο και στο Node.js. Μπορείτε να κάνετε import από το `greek-dev-kit` ή απευθείας από την ενότητα που χρειάζεστε.

| Ενότητες | Χρήση |
| --- | --- |
| `validators`, `privacy` | Έλεγχος μορφής και απόκρυψη στοιχείων |
| `text`, `interchange` | Greeklish, αριθμοί ολογράφως, αρχεία CSV και κωδικοποιήσεις |
| `finance`, `banking` | ΦΠΑ, δόσεις, ελληνικά IBAN και κωδικοί RF |
| `calendar` | Αργίες, εργάσιμες ημέρες και προθεσμίες |
| `addresses`, `business` | Αναζήτηση σε δικά σας δεδομένα διευθύνσεων και επιχειρήσεων |

Μπορείτε να χρησιμοποιήσετε το `greek-dev-kit/registries` και το `greek-dev-kit/mydata` μόνο σε server με Node.js. Με το πρώτο κάνετε αναζητήσεις στο ΓΕΜΗ και στο VIES. Με το δεύτερο συνδέεστε στο myDATA της ΑΑΔΕ. Κρατήστε τα κλειδιά πρόσβασης στον server.

Η έκδοση 0.1.0 βρίσκεται υπό ανάπτυξη.

Ένας ΑΦΜ μπορεί να περάσει τον τοπικό έλεγχο χωρίς να έχει εκδοθεί από την ΑΑΔΕ. Ο έλεγχος XML του myDATA καλύπτει μέρος των προδιαγραφών της ΑΑΔΕ.

[Οδηγός API](/el/api) | [Πηγές και περιορισμοί](/el/sources)

[Άδεια χρήσης](https://github.com/senecovian/greek-dev-kit/blob/main/README.en.md#license)
