# Sources and limitations

[Ελληνικά](/el/sources) | **English**

Reviewed 2026-12-11. Recheck all legal, tax and technical specifications before release.

## Identifiers

- [OECD Greece TIN information](https://www.oecd.org/content/dam/oecd/en/topics/policy-issue-focus/aeoi/greece-tin.pdf) establishes the AFM format.
- [Greek Parliament AMKA description](https://www.hellenicparliament.gr/UserFiles/a08fc2dd-61a9-4a83-b09a-09f4c564609d/es20130514.pdf) describes the birth-date, serial and check-digit structure.
- [python-stdnum Greek VAT](https://arthurdejong.org/python-stdnum/doc/2.1/stdnum.gr.vat) and [AMKA](https://arthurdejong.org/python-stdnum/doc/2.1/stdnum.gr.amka) document commonly implemented checks. An authoritative publication of the exact AFM and AMKA checksum algorithms was not located. The algorithms need independent verification before release.
- [SWIFT IBAN Registry release 103](https://www.swift.com/sites/default/files/files/iban-registry_4.pdf) specifies ISO 13616 country formats and MOD97-10. The implementation checks all 89 registered country structures and MOD97-10. Country patterns were cross-checked against the [registry-derived reference](https://camreader.com/guides/iban-regex); national BBAN checks and account issuance are outside the scope. Verify against the official country examples during final testing.
- Postal code validation is format-only; it does not check assignment.

## Greek text

[ELOT 743 / ISO 843](https://passport.gov.gr/passports/GrElotConverter/GrElotConverterEn.html) is the standard reference. The current standard-style mode is an independent approximation, not a certified implementation. Verify all contextual rules against the official standard before release. Reverse transliteration is necessarily ambiguous.

## VAT

[Ministry of Economy and Finance VAT guide](https://minfin.gov.gr/en/tax-policy/tax-guide/value-added-tax-vat/) and [AADE circular E.2113/31-12-2025](https://aade.gr/egkyklioi-kai-apofaseis/e-2113-31-12-2025) support the 2026 snapshot. The island reduction applies only when legal geographic and transaction conditions are met. The API intentionally does not infer entitlement. Earlier and future rate histories are not supplied.

## Calendar

[Ministry of Labour official holidays](https://ypergasias.gov.gr/en/labour-relations/individual-employment-relations/working-time-limits/) lists the national mandatory days. [Bank of Greece 2027 holiday notice](https://www.bankofgreece.gr/en/news-and-media/press-office/news-list/news?announcement=606905a3-a71c-40a6-b96d-92557375ce29) illustrates that Labour Day transfer dates depend on decisions. The known 2024 transfer is included; other affected years require caller-provided verified dates. Religious holidays and sector-specific working rules are not equivalent to statutory private-sector holidays.

## Address data

No redistributable address dataset was verified, so none is distributed. Users must verify licensing, accuracy and update dates for any records they supply. Do not commit proprietary or personal data. Search supports accent-insensitive Greek and heuristic Greeklish but does not guarantee official street formatting or fuzzy correction.

## myDATA

[AADE technical specifications](https://www.aade.gr/en/mydata/technical-specifications-versions-mydata) and the [ERP API specification version 2.0.2, September 2026](https://www.aade.gr/sites/default/files/2026-09/myDATA%20API%20Documentation%20v2.0.2_official_erp_1.pdf) describe the endpoints, credentials and response structures. The complete XSD bundle and every invoice-specific rule have not been independently reviewed; full schema-derived models and validation remain release blockers. The SDK has not sent any requests to AADE. The XML parser dependency is fast-xml-parser; verify its license, transitive licenses and security advisories locally before release.

## Licensing

grDK is licensed under LGPL-2.1-only with a custom linking and bundling exception. See [LICENSE](https://github.com/senecovian/greek-dev-kit/blob/main/LICENSE) and the [exception in the README](https://github.com/senecovian/greek-dev-kit/blob/main/README.en.md#linking-and-bundling-exception) for the binding terms. Independent applications may remain proprietary; the library itself and distributed modifications remain subject to LGPL requirements. The exception is specific to grDK and is not an independently reviewed standard SPDX exception. No third-party address datasets or specification documents are redistributed. Source links are references, not embedded copies. Dependencies have their own licensing obligations.
