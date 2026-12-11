# Greek Developer Kit

[Ελληνικά](/el/) | **English**

A TypeScript library for Greek identifiers, transliteration, VAT, dates, postal addresses and AADE myDATA integration. Licensed under LGPL 2.1 only with a linking and bundling exception.

## Get grDK from GitHub

The source code is available exclusively through [GitHub](https://github.com/senecovian/greek-dev-kit). Download the [ZIP archive](https://github.com/senecovian/greek-dev-kit/archive/refs/heads/main.zip) or clone the repository:

```sh
git clone --branch main https://github.com/senecovian/greek-dev-kit.git
cd greek-dev-kit
```

Extract the ZIP archive if you downloaded it instead. For local builds and installation into another application, follow the [local development instructions](https://github.com/senecovian/greek-dev-kit/blob/main/CONTRIBUTING.en.md). Node.js 22.12 or later is required. The build procedure has not yet been verified.

## Usage

```ts
import { toGreeklish, calculateVAT, getHolidays } from 'greek-dev-kit';

toGreeklish('Καλημέρα');
calculateVAT('19.99', 24);
getHolidays(2026);
```

See the [API reference](/api) and [sources and limitations](/sources). Never use unverified development builds for financial submissions.
