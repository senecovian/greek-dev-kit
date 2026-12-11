# grDK: Greek Developer Kit

[Ελληνικά](README.md) | **English**

The missing standard library for Greek applications.

grDK is a TypeScript library for developers building software for the Greek market. It brings together common utilities for e-commerce, accounting, payments and public-sector integrations.

The core utilities are designed for Node.js and browsers without imported runtime libraries. The myDATA integration is server-side only.

## Features

- AFM, AMKA, IBAN and postal-code format validation.
- Greeklish conversion, accent removal and text normalization.
- Decimal VAT calculations and currency formatting.
- Orthodox Easter, public holidays and working days.
- Address and postal-code search using caller-supplied data.
- AADE myDATA integration over XML.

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

```ts
import { calculateVAT, normalizeGreek, getOrthodoxEaster } from 'greek-dev-kit';

calculateVAT('100.00', 24);
normalizeGreek('Θεσσαλονίκη');
getOrthodoxEaster(2026);
```

Individual entry points: `greek-dev-kit/validators`, `/text`, `/finance`, `/calendar`, `/addresses` and `/mydata` (Node.js only).

## Documentation

See the [API reference](docs/api.md), [sources and limitations](docs/sources.md), and [contribution and release guide](CONTRIBUTING.en.md).

## Development status

Version 0.1.0 is under development and has not been published. Build, type, lint and functional checks, along with full myDATA specification verification, are outstanding. Production use is not yet recommended.

Structural validation does not establish that an identifier has been issued. No postal-code database is bundled.

## License

Copyright © 2026 senecovian and contributors.

grDK is licensed under **GNU LGPL version 2.1 only, with a linking and bundling exception**.

Commercial and closed-source applications may use and bundle the library without disclosing their independent application code or providing relinking capabilities. When distributing grDK, the obligations concerning the library itself still apply, including making its corresponding source and any modifications available. Third-party licenses remain applicable.

See [LICENSE](LICENSE) and [LICENSE-EXCEPTION](LICENSE-EXCEPTION) for the binding terms. No warranty is provided.
