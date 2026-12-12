# Πηγές και περιορισμοί

**Ελληνικά** | [English](/sources)

## ΑΦΜ, ΑΜΚΑ και IBAN

- Οι [πληροφορίες του ΟΟΣΑ για τον ελληνικό ΑΦΜ](https://www.oecd.org/content/dam/oecd/en/topics/policy-issue-focus/aeoi/greece-tin.pdf) καθορίζουν τη μορφή του ΑΦΜ.
- Η [απάντηση του Υπουργείου Εργασίας για τον ΑΜΚΑ, αρ. πρωτ. 7359/112/Φ90022, 1 Απριλίου 2013](https://www.hellenicparliament.gr/UserFiles/67715b2c-ec81-4f0c-ad6a-476a34d732bd/8024609.pdf#page=2) περιγράφει πώς κατανέμονται τα έντεκα ψηφία.
- Για το ψηφίο ελέγχου του ΑΦΜ η βιβλιοθήκη χρησιμοποιεί σταθμισμένο άθροισμα με δυνάμεις του 2 και για τον ΑΜΚΑ τον αλγόριθμο Luhn. Οι παραπάνω πηγές τεκμηριώνουν τη δομή των αριθμών, χωρίς να επιβεβαιώνουν τους ακριβείς αλγορίθμους.
- Το [μητρώο IBAN της SWIFT, έκδοση 103, Σεπτέμβριος 2026](https://www.swift.com/sites/default/files/files/iban-registry_4.pdf) περιγράφει τον έλεγχο MOD97-10 και τη δομή του IBAN ανά χώρα. Δεν ελέγχονται πρόσθετα εθνικά ψηφία ελέγχου του BBAN ή η ύπαρξη λογαριασμού.
- Η επικύρωση ταχυδρομικών κωδίκων αφορά μόνο τη μορφή, όχι την αντιστοίχιση σε πραγματική περιοχή.

## Ελληνικό κείμενο

Η λειτουργία `standard` προσεγγίζει τη μεταγραφή του [ΕΛΟΤ 743 / ISO 843](https://www.passport.gov.gr/passports/GrElotConverter/GrElotConverter.html). Δείτε τον [πίνακα μεταγραφής της ελληνικής αντιπροσωπείας στην UNGEGN, 2023](https://unstats.un.org/unsd/ungegn/sessions/3rd_session_2023/documents/Greece_UNGEGN%20session%202023%20PP_GR.pdf#page=4) και τις [σημειώσεις 1 έως 5 και 9 του πίνακα ΕΛΟΤ 743](https://digitallibrary.un.org/record/4009853/files/1373508_E.pdf#page=130). Η αντίστροφη μεταγραφή είναι προσεγγιστική.

Για τα αριθμητικά δείτε τη [γραφή των αριθμητικών](https://ebooks.edu.gr/ebooks/v/html/8547/2354/Orthografiko-Lexiko_D-E-ST-Dimotikou_html-apli/indexd_03.html) και για το πληκτρολόγιο τη [διάταξη CLDR](https://unicode.org/cldr/charts/41/keyboards/layouts/el.html).

## ΦΠΑ

Το [άρθρο 11 του ν. 5246/2025, ΦΕΚ Α΄ 198](https://www.aade.gr/sites/default/files/2025-11/%CE%91%CE%A0%CE%9F%CE%A3%CE%A0%CE%91%CE%A3%CE%9C%CE%91%20%CE%A6%CE%95%CE%9A%20%CE%91%20198_2025%20%CE%9D%205246_2025.pdf#page=11) τροποποιεί το άρθρο 26 του Κώδικα ΦΠΑ. Η [εγκύκλιος Ε.2113/31.12.2025](https://aade.gr/sites/default/files/2026-01/e2113_2025.pdf) εξηγεί τις προϋποθέσεις της νησιωτικής μείωσης και ο [οδηγός ΦΠΑ του Υπουργείου](https://minfin.gov.gr/en/tax-policy/tax-guide/value-added-tax-vat/) παραθέτει τους συντελεστές. Ο πίνακας καλύπτει το διάστημα από 1 Ιανουαρίου έως 12 Δεκεμβρίου 2026. Η εφαρμογή επιλέγει τον κατάλληλο συντελεστή και ελέγχει τυχόν απαλλαγές.

## Ημερολόγιο

Το [Υπουργείο Εργασίας](https://ypergasias.gov.gr/en/labour-relations/individual-employment-relations/working-time-limits/) παραθέτει τις υποχρεωτικές αργίες. Η [απόφαση για την Πρωτομαγιά του 2024](https://ypergasias.gov.gr/domna-michailidou-tin-triti-7-maiou-metatithetai-i-argia-tis-protomagias/) όρισε την Τρίτη 7 Μαΐου. Για άλλα έτη με μεταφορά δώστε την επίσημη ημερομηνία μέσω `labourDayTransfers`.

## Δεδομένα διευθύνσεων

Δεν βρέθηκε ακόμη βάση διευθύνσεων με επιβεβαιωμένο δικαίωμα αναδιανομής, γι' αυτό το grDK δεν περιλαμβάνει τέτοια δεδομένα. Ελέγξτε την άδεια χρήσης, την ακρίβεια και την ημερομηνία ενημέρωσης της βάσης που θα χρησιμοποιήσετε. Μην ανεβάζετε προσωπικά δεδομένα ή δεδομένα τρίτων χωρίς άδεια. Η αναζήτηση αγνοεί τους τόνους και υποστηρίζει Greeklish, αλλά δεν εγγυάται την επίσημη γραφή μιας οδού ούτε διορθώνει όλα τα ορθογραφικά λάθη.

## Τηλέφωνα, έγγραφα και επιχειρήσεις

Η [ΕΕΤΤ](https://www.eett.gr/parochoi/ilektronikes-epikoinonies/arithmodotisi/ekchoriseis-arithmon/) δημοσιεύει τις σειρές αριθμών. Η [Διεύθυνση Διαβατηρίων](https://www.passport.gov.gr/passports/SearchStolenLostPassGr/) περιγράφει τη μορφή αριθμού διαβατηρίου. Για τις πινακίδες χρησιμοποιήθηκαν η [απόφαση Β/24177/667/2000, ενότητα ΙΓ](https://gdme.crete.gov.gr/wp-content/uploads/2019/02/Yp_Apofasi_B_24177_667_2000_FEK_36_B.pdf#page=6) και για τα κοινά γράμματα το [in.gr](https://www.in.gr/2024/10/18/go-fun/perierga/ti-simainoun-ta-grammata-stis-pinakides-kykloforias-ton-aytokiniton) ως δευτερογενής πηγή. Δείτε επίσης τον [αριθμό ΓΕΜΗ](https://www.government.gov.gr/%CF%80%CF%81%CF%89%CF%84%CE%B9%CE%AC-%CF%84%CE%B7%CF%82-%CE%B5%CE%BB%CE%BB%CE%AC%CE%B4%CE%B1%CF%82-%CF%83%CF%84%CE%B7-%CE%B4%CE%B9%CE%B1%CF%83%CF%8D%CE%BD%CE%B4%CE%B5%CF%83%CE%B7-%CF%84%CE%BF%CF%85/) και τις [νομικές μορφές](https://www.businessportal.gr/%CE%B8%CE%AD%CE%BB%CF%89-%CE%BD%CE%B1-%CF%83%CF%85%CF%83%CF%84%CE%AE%CF%83%CF%89-%CE%BC%CE%B9%CE%B1-%CE%BD%CE%AD%CE%B1-%CE%B5%CF%80%CE%B9%CF%87%CE%B5%CE%AF%CF%81%CE%B7%CF%83%CE%B7/).

## Πληρωμές

Για τα ψηφία ελέγχου χρησιμοποιήθηκαν το [εγχειρίδιο IBAN της Κεντρικής Τράπεζας της Κύπρου](https://www.centralbank.cy/images/media/pdf_el/manual_gr3.pdf#page=13) και οι [οδηγίες της Finance Finland για το RF, Οκτώβριος 2023](https://www.finanssiala.fi/wp-content/uploads/2024/04/structure-of-the-rf-creditor-reference-iso-11649.pdf). Η δημιουργία κειμένου για QR βασίζεται στην ενότητα 2.2 του [EPC069-12 έκδοση 3.1](https://www.europeanpaymentscouncil.eu/sites/default/files/kb/file/2024-03/EPC069-12%20v3.1%20Quick%20Response%20Code%20-%20Guidelines%20to%20Enable%20the%20Data%20Capture%20for%20the%20Initiation%20of%20an%20SCT.pdf#page=5).

Για τις αναζητήσεις χρησιμοποιούνται οι προδιαγραφές [ΓΕΜΗ Open Data v1, getCompanyByArGemi](https://opendata-api.businessportal.gr/opendata/docs/) και [VIES checkVat](https://ec.europa.eu/taxation_customs/vies/checkVatService.wsdl).

## myDATA

Για τους τρόπους πληρωμής και τις αναφορές δείτε τις ενότητες 4.2.4 και 4.2.8 έως 4.2.11 του οδηγού ERP. Για την κατάσταση διακίνησης δείτε τις [προδιαγραφές ψηφιακού δελτίου αποστολής 2.0.2, ενότητες 3.2.4 και 5.2](https://www.aade.gr/sites/default/files/2026-09/myDATA%20API%20Documentation_DeliveryNote_v2.0.2_official_0.pdf).

Οι [τεχνικές προδιαγραφές της ΑΑΔΕ](https://www.aade.gr/en/mydata/technical-specifications-versions-mydata) και οι [προδιαγραφές ERP API έκδοσης 2.0.2, Σεπτέμβριος 2026](https://www.aade.gr/sites/default/files/2026-09/myDATA%20API%20Documentation%20v2.0.2_official_erp_1.pdf) περιγράφουν τις κλήσεις ERP. Το [πακέτο XSD 2.0.2](https://www.aade.gr/sites/default/files/2026-09/v2.0.2XSDs_0.zip) ορίζει τη δομή των παραστατικών, των χαρακτηρισμών και των αποκρίσεων. Οι τοπικοί έλεγχοι καλύπτουν μέρος των περιορισμών του σχήματος. Δείτε τον [οδηγό API](/el/api#mydata).

Στις ενότητες 4.2.6 και 4.2.7 τα URL αναφέρουν `counterVatNumber`. Ο client χρησιμοποιεί `receiverVatNumber`, όπως οι πίνακες παραμέτρων και η [διευκρίνιση της ΑΑΔΕ για τα φίλτρα](https://www.aade.gr/sites/default/files/2022-07/emploutismos_methodwn_Request.pdf). Η μορφή `DD/MM/YYYY` ακολουθεί την ενότητα 4.2.8. Οι δύο ενότητες για τα παραστατικά δεν προσδιορίζουν ρητά τη μορφή.

## Άδειες χρήσης

Το grDK διατίθεται με την LGPL έκδοση 2.1 αποκλειστικά, με ειδική εξαίρεση για σύνδεση και ενσωμάτωση κώδικα. Οι πλήρεις νομικοί όροι βρίσκονται στο [LICENSE](https://github.com/senecovian/greek-dev-kit/blob/main/LICENSE) και στην [εξαίρεση του αγγλικού README](https://github.com/senecovian/greek-dev-kit/blob/main/README.en.md#linking-and-bundling-exception). Ο ανεξάρτητος κώδικας των εφαρμογών μπορεί να παραμένει κλειστός, ενώ η διανομή της ίδιας της βιβλιοθήκης και των τροποποιήσεών της εξακολουθεί να διέπεται από την LGPL. Η εξαίρεση αφορά ειδικά το grDK και δεν αποτελεί ανεξάρτητα ελεγμένη τυποποιημένη εξαίρεση SPDX. Δεν αναδιανέμουμε βάσεις διευθύνσεων ή έγγραφα προδιαγραφών τρίτων. Παραθέτουμε μόνο συνδέσμους προς τις πηγές. Οι άδειες των εξαρτήσεων ισχύουν κανονικά.
