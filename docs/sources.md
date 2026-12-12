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

For spelling see [Greek numerals](https://ebooks.edu.gr/ebooks/v/html/8547/2354/Orthografiko-Lexiko_D-E-ST-Dimotikou_html-apli/indexd_03.html) and for keyboard mapping see [CLDR](https://unicode.org/cldr/charts/41/keyboards/layouts/el.html).

## VAT

[Article 11 of Law 5246/2025, Government Gazette A 198](https://www.aade.gr/sites/default/files/2025-11/%CE%91%CE%A0%CE%9F%CE%A3%CE%A0%CE%91%CE%A3%CE%9C%CE%91%20%CE%A6%CE%95%CE%9A%20%CE%91%20198_2025%20%CE%9D%205246_2025.pdf#page=11) amends article 26 of the VAT Code. [AADE circular E.2113 of 31 December 2025](https://aade.gr/sites/default/files/2026-01/e2113_2025.pdf) explains the island reduction. The [Ministry’s VAT guide](https://minfin.gov.gr/en/tax-policy/tax-guide/value-added-tax-vat/) lists the rates. The table covers 1 January through 12 December 2026. Callers must determine eligibility, applicable rates and exemptions.

## Calendar

[Ministry of Labour official holidays](https://ypergasias.gov.gr/en/labour-relations/individual-employment-relations/working-time-limits/) lists mandatory holidays. The [Ministry’s 2024 Labour Day announcement](https://ypergasias.gov.gr/domna-michailidou-tin-triti-7-maiou-metatithetai-i-argia-tis-protomagias/) specifies Tuesday 7 May. Supply verified transfer dates for other years via `labourDayTransfers`.

## Address data

No redistributable address dataset was verified, so none is distributed. Users must verify licensing, accuracy and update dates for any records they supply. Do not commit proprietary or personal data. Search supports accent-insensitive Greek and heuristic Greeklish but does not guarantee official street formatting or fuzzy correction.

## Phones, documents and businesses

[EETT’s allocation table](https://www.eett.gr/en/operators/electronic-communications/numbering/allocation-of-numbers/) lists number ranges. The [Passport Directorate](https://www.passport.gov.gr/passports/SearchStolenLostPassGr/) describes passport numbers. For plates see [decision B/24177/667/2000, section ΙΓ](https://gdme.crete.gov.gr/wp-content/uploads/2019/02/Yp_Apofasi_B_24177_667_2000_FEK_36_B.pdf#page=6) and [in.gr](https://www.in.gr/2024/10/18/go-fun/perierga/ti-simainoun-ta-grammata-stis-pinakides-kykloforias-ton-aytokiniton) as a secondary source for the shared letters. See also the [GEMI number format](https://www.government.gov.gr/%CF%80%CF%81%CF%89%CF%84%CE%B9%CE%AC-%CF%84%CE%B7%CF%82-%CE%B5%CE%BB%CE%BB%CE%AC%CE%B4%CE%B1%CF%82-%CF%83%CF%84%CE%B7-%CE%B4%CE%B9%CE%B1%CF%83%CF%8D%CE%BD%CE%B4%CE%B5%CF%83%CE%B7-%CF%84%CE%BF%CF%85/) and [legal forms](https://www.businessportal.gr/%CE%B8%CE%AD%CE%BB%CF%89-%CE%BD%CE%B1-%CF%83%CF%85%CF%83%CF%84%CE%AE%CF%83%CF%89-%CE%BC%CE%B9%CE%B1-%CE%BD%CE%AD%CE%B1-%CE%B5%CF%80%CE%B9%CF%87%CE%B5%CE%AF%CF%81%CE%B7%CF%83%CE%B7/).

## Payments

Check digits follow the [Central Bank of Cyprus IBAN manual](https://www.centralbank.cy/images/media/pdf_el/manual_gr3.pdf#page=13) and [Finance Finland’s RF guide, October 2023](https://www.finanssiala.fi/wp-content/uploads/2024/04/structure-of-the-rf-creditor-reference-iso-11649.pdf). QR text follows the field order in [EPC069-12 version 3.1, section 2.2](https://www.europeanpaymentscouncil.eu/sites/default/files/kb/file/2024-03/EPC069-12%20v3.1%20Quick%20Response%20Code%20-%20Guidelines%20to%20Enable%20the%20Data%20Capture%20for%20the%20Initiation%20of%20an%20SCT.pdf#page=5).

Registry lookups follow [ΓΕΜΗ Open Data v1, getCompanyByArGemi](https://opendata-api.businessportal.gr/opendata/docs/) and [VIES checkVat](https://ec.europa.eu/taxation_customs/vies/checkVatService.wsdl).

## myDATA

See ERP sections 4.2.4 and 4.2.8 through 4.2.11 for payments and reports. Delivery status follows the [digital delivery note specification 2.0.2, sections 3.2.4 and 5.2](https://www.aade.gr/sites/default/files/2026-09/myDATA%20API%20Documentation_DeliveryNote_v2.0.2_official_0.pdf).

[AADE technical specifications](https://www.aade.gr/en/mydata/technical-specifications-versions-mydata) and the [ERP API specification version 2.0.2, September 2026](https://www.aade.gr/sites/default/files/2026-09/myDATA%20API%20Documentation%20v2.0.2_official_erp_1.pdf) describe the ERP calls. The [2.0.2 XSD archive](https://www.aade.gr/sites/default/files/2026-09/v2.0.2XSDs_0.zip) defines invoices, classifications and responses. See the [API guide](/api#mydata) for the subset of constraints checked locally.

In sections 4.2.6 and 4.2.7 the example URLs use `counterVatNumber`. The client follows the parameter tables and [AADE’s filter note](https://www.aade.gr/sites/default/files/2022-07/emploutismos_methodwn_Request.pdf) and sends `receiverVatNumber`. The client uses the `DD/MM/YYYY` convention from section 4.2.8. The two document endpoints do not explicitly specify a date format.

## Licensing

grDK is licensed under LGPL-2.1-only with a custom linking and bundling exception. See [LICENSE](https://github.com/senecovian/greek-dev-kit/blob/main/LICENSE) and the [exception in the README](https://github.com/senecovian/greek-dev-kit/blob/main/README.en.md#linking-and-bundling-exception) for the binding terms. Independent applications may remain proprietary; the library itself and distributed modifications remain subject to LGPL requirements. The exception is specific to grDK and is not an independently reviewed standard SPDX exception. No third-party address datasets or specification documents are redistributed. Source links are references, not embedded copies. Dependencies have their own licensing obligations.
