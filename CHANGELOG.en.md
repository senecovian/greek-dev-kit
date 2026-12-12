# Changelog

[Ελληνικά](CHANGELOG.md) | **English**

## 0.1.0 (unreleased)

- Validate AFM, AMKA, IBAN, phone numbers and postal codes. Mask identifiers and redact text.
- Normalize Greek text, convert Greeklish, spell out numbers and read or write CSV files in Greek encodings.
- Calculate VAT by rate with per-line rounding, format decimal amounts and split installments.
- Parse Greek IBANs and generate RF payment references.
- Calculate deadlines and working days with holiday names in Greek or English.
- Search supplied address, settlement and business records. Query GEMI and VIES from Node.js.
- Prepare myDATA invoices, classifications and payment methods with typed XML builders. The client checks XML structure before submission, retrieves reports and checks delivery note status. Document queries use `DD/MM/YYYY`.
- Import modules individually or use the core entry point. The package includes Greek and English documentation and the LGPL 2.1 linking and bundling exception.
