# Greek Dev Kit

**Ελληνικά** | [English](/)

Βιβλιοθήκη TypeScript για ελληνικές εφαρμογές. Περιλαμβάνει ελέγχους ΑΦΜ, ΑΜΚΑ και IBAN, εργαλεία για ελληνικό κείμενο, υπολογισμούς ΦΠΑ και εργάσιμες ημέρες.

## Λήψη και εγκατάσταση

Το Greek Dev Kit διατίθεται αποκλειστικά μέσω [GitHub](https://github.com/senecovian/greek-dev-kit). Κατεβάστε και αποσυμπιέστε το [ZIP](https://github.com/senecovian/greek-dev-kit/archive/refs/heads/main.zip) ή πάρτε τον κώδικα με Git.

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

Για καθαρή αξία 19,99 € και συντελεστή 24%, το `invoice.vat` είναι `'4.80'` και το `invoice.gross` είναι `'24.79'`. Τα ποσά επιστρέφονται ως δεκαδικά string.

## Ενότητες

Στον browser και στο Node.js μπορείτε να εισαγάγετε συναρτήσεις από το `greek-dev-kit` ή από την ενότητα που χρειάζεστε.

| Ενότητες | Χρήση |
| --- | --- |
| `validators`, `privacy` | Έλεγχος μορφής και απόκρυψη στοιχείων |
| `text`, `interchange` | Greeklish, αριθμοί ολογράφως, αρχεία CSV και κωδικοποιήσεις |
| `finance`, `banking` | ΦΠΑ, δόσεις, ελληνικά IBAN και κωδικοί RF |
| `calendar` | Αργίες, εργάσιμες ημέρες και προθεσμίες |
| `addresses`, `business` | Αναζήτηση σε δικά σας δεδομένα διευθύνσεων και επιχειρήσεων |

Μόνο σε server Node.js μπορείτε να χρησιμοποιήσετε το `greek-dev-kit/registries` για ΓΕΜΗ και VIES και το `greek-dev-kit/mydata` για επικοινωνία με την ΑΑΔΕ. Κρατήστε τα κλειδιά πρόσβασης στον server.

Η έκδοση 0.1.0 βρίσκεται υπό ανάπτυξη. Οι τοπικοί έλεγχοι δεν επιβεβαιώνουν την έκδοση ενός αριθμού. Ο έλεγχος XML του myDATA καλύπτει μέρος των προδιαγραφών της ΑΑΔΕ.

[Οδηγός API](/el/api) | [Πηγές και περιορισμοί](/el/sources)

[Άδεια χρήσης](https://github.com/senecovian/greek-dev-kit/blob/main/README.en.md#license)
