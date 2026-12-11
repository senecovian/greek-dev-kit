# Greek Developer Kit

[Ελληνικά](/el/) | **English**

A TypeScript library for Greek identifiers, transliteration, VAT, dates, postal addresses and AADE myDATA integration. Licensed under LGPL 2.1 only with a linking and bundling exception.

grDK is currently an unreleased implementation. Install dependencies and build locally from the repository. When an approved npm release exists, install with `npm install greek-dev-kit`.

```ts
import { toGreeklish, calculateVAT, getHolidays } from 'greek-dev-kit';

toGreeklish('Καλημέρα');
calculateVAT('19.99', 24);
getHolidays(2026);
```

See the [API reference](/api) and [sources and limitations](/sources). Never use unverified development builds for financial submissions.
