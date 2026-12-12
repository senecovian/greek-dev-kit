# Sources and limitations

[Ελληνικά](/el/sources) | **English**

## Identifiers

- [OECD Greece TIN information](https://www.oecd.org/content/dam/oecd/en/topics/policy-issue-focus/aeoi/greece-tin.pdf) establishes the AFM format.
- The [Ministry of Labour response on AMKA, ref. 7359/112/Φ90022, 1 April 2013](https://www.hellenicparliament.gr/UserFiles/67715b2c-ec81-4f0c-ad6a-476a34d732bd/8024609.pdf#page=2) explains the eleven-digit structure.
- The library uses a power-of-two weighted sum for AFM and Luhn for AMKA. The sources above describe the formats but do not establish the exact checksum algorithms.
- The [SWIFT IBAN Registry, release 103, September 2026](https://www.swift.com/sites/default/files/files/iban-registry_4.pdf) gives the MOD97-10 rule and the IBAN structure for each country. National BBAN checks and account verification are outside the scope of the validator.
- Postal code validation is format-only; it does not check assignment.

## Greek text

The `standard` mode approximates [ELOT 743 / ISO 843](https://www.passport.gov.gr/passports/GrElotConverter/GrElotConverter.html). See the [Greek delegation’s UNGEGN transcription table, 2023](https://unstats.un.org/unsd/ungegn/sessions/3rd_session_2023/documents/Greece_UNGEGN%20session%202023%20PP_GR.pdf#page=4) and [notes 1 to 5 and 9 of the ELOT 743 table](https://digitallibrary.un.org/record/4009853/files/1373508_E.pdf#page=130). Reverse transliteration is ambiguous.

## VAT

[Article 11 of Law 5246/2025, Government Gazette A 198](https://www.aade.gr/sites/default/files/2025-11/%CE%91%CE%A0%CE%9F%CE%A3%CE%A0%CE%91%CE%A3%CE%9C%CE%91%20%CE%A6%CE%95%CE%9A%20%CE%91%20198_2025%20%CE%9D%205246_2025.pdf#page=11) amends article 26 of the VAT Code. [AADE circular E.2113 of 31 December 2025](https://aade.gr/sites/default/files/2026-01/e2113_2025.pdf) explains the island reduction. The [Ministry’s VAT guide](https://minfin.gov.gr/en/tax-policy/tax-guide/value-added-tax-vat/) lists the rates. The table covers 1 January through 12 December 2026. Callers must determine eligibility, applicable rates and exemptions.

## Calendar

[Ministry of Labour official holidays](https://ypergasias.gov.gr/en/labour-relations/individual-employment-relations/working-time-limits/) lists mandatory holidays. The [Ministry’s 2024 Labour Day announcement](https://ypergasias.gov.gr/domna-michailidou-tin-triti-7-maiou-metatithetai-i-argia-tis-protomagias/) specifies Tuesday 7 May. Supply verified transfer dates for other years via `labourDayTransfers`.

## Address data

No redistributable address dataset was verified, so none is distributed. Users must verify licensing, accuracy and update dates for any records they supply. Do not commit proprietary or personal data. Search supports accent-insensitive Greek and heuristic Greeklish but does not guarantee official street formatting or fuzzy correction.

## myDATA

[AADE technical specifications](https://www.aade.gr/en/mydata/technical-specifications-versions-mydata) and the [ERP API specification version 2.0.2, September 2026](https://www.aade.gr/sites/default/files/2026-09/myDATA%20API%20Documentation%20v2.0.2_official_erp_1.pdf) describe the ERP calls. The [2.0.2 XSD archive](https://www.aade.gr/sites/default/files/2026-09/v2.0.2XSDs_0.zip) defines invoices, classifications and responses. See the [API guide](/api#mydata) for the subset of constraints checked locally.

In sections 4.2.6 and 4.2.7 the example URLs use `counterVatNumber`. The client follows the parameter tables and [AADE’s filter note](https://www.aade.gr/sites/default/files/2022-07/emploutismos_methodwn_Request.pdf) and sends `receiverVatNumber`. The client uses the `DD/MM/YYYY` convention from section 4.2.8. The two document endpoints do not explicitly specify a date format.

## Licensing

grDK is licensed under LGPL-2.1-only with a custom linking and bundling exception. See [LICENSE](https://github.com/senecovian/greek-dev-kit/blob/main/LICENSE) and the [exception in the README](https://github.com/senecovian/greek-dev-kit/blob/main/README.en.md#linking-and-bundling-exception) for the binding terms. Independent applications may remain proprietary; the library itself and distributed modifications remain subject to LGPL requirements. The exception is specific to grDK and is not an independently reviewed standard SPDX exception. No third-party address datasets or specification documents are redistributed. Source links are references, not embedded copies. Dependencies have their own licensing obligations.
