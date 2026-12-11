# Greek Developer Kit

[Ελληνικά](/el/) | **English**

A TypeScript library for Greek identifiers, transliteration, VAT, dates, postal addresses and AADE myDATA integration. Licensed under LGPL 2.1 only with a linking and bundling exception.

## Local installation from GitHub

grDK is not published to the npm registry. The current version is available as source code on GitHub. You need Git, Node.js 22.12 or later, npm and access to the repository.

Clone the development branch and build it locally:

```sh
git clone --branch grdk-foundation https://github.com/senecovian/greek-dev-kit.git
cd greek-dev-kit
npm install
npm run typecheck
npm run lint
npm run build
npm pack
```

If all commands succeed, npm pack creates `greek-dev-kit-0.1.0.tgz` in the repository directory. To use it in another application, open that application's directory and install the local archive:

```sh
npm install /path/to/greek-dev-kit/greek-dev-kit-0.1.0.tgz
```

Replace the example path with the actual path to the archive. This installs the local build, not a registry release. The package is still under development and these build steps have not yet been verified.

## Usage

```ts
import { toGreeklish, calculateVAT, getHolidays } from 'greek-dev-kit';

toGreeklish('Καλημέρα');
calculateVAT('19.99', 24);
getHolidays(2026);
```

See the [API reference](/api) and [sources and limitations](/sources). Never use unverified development builds for financial submissions.
