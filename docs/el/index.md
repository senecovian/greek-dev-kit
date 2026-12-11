# grDK: Greek Developer Kit

**Ελληνικά** | [English](/)

Το grDK συγκεντρώνει λειτουργίες TypeScript που χρειάζονται συχνά οι προγραμματιστές στην Ελλάδα: ελέγχους ΑΦΜ, ΑΜΚΑ και IBAN, μετατροπή Greeklish, υπολογισμό ΦΠΑ, αργίες, αναζήτηση διευθύνσεων και διασύνδεση με το myDATA της ΑΑΔΕ.

## Λήψη από το GitHub

Ο πηγαίος κώδικας του grDK διατίθεται αποκλειστικά μέσω του [GitHub](https://github.com/senecovian/greek-dev-kit). Κατεβάστε το [αρχείο ZIP](https://github.com/senecovian/greek-dev-kit/archive/refs/heads/main.zip) ή χρησιμοποιήστε το Git:

```sh
git clone --branch main https://github.com/senecovian/greek-dev-kit.git
cd greek-dev-kit
```

Αν κατεβάσατε το ZIP, αποσυμπιέστε το. Για να κάνετε build τοπικά και να χρησιμοποιήσετε τη βιβλιοθήκη σε άλλη εφαρμογή, ακολουθήστε τις [οδηγίες τοπικής ανάπτυξης](https://github.com/senecovian/greek-dev-kit/blob/main/CONTRIBUTING.md). Απαιτείται Node.js 22.12 ή νεότερη έκδοση. Η διαδικασία του build δεν έχει ακόμη επαληθευτεί.

## Χρήση

```ts
import { toGreeklish, calculateVAT, getHolidays } from 'greek-dev-kit';

toGreeklish('Καλημέρα');
calculateVAT('19.99', 24);
getHolidays(2026);
```

Δείτε τον [οδηγό API](/el/api) και τις [πηγές και τους περιορισμούς](/el/sources). Μην χρησιμοποιείτε μη ελεγμένες εκδόσεις για πραγματικές φορολογικές υποβολές.

Το grDK διατίθεται με LGPL 2.1 και ειδική εξαίρεση για σύνδεση και ενσωμάτωση σε εφαρμογές, ακόμη και κλειστού κώδικα.
