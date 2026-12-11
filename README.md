# grDK: Greek Developer Kit

[Ελληνικά](README.el.md) | **English**

The missing standard library for Greek applications.

grDK is a modular TypeScript toolkit for Greek e-commerce, accounting, fintech and general applications. Core utilities are designed for Node.js and browsers, with no imported runtime libraries. The myDATA transport is a separate Node.js entry point.

**Development status:** 0.1.0 is not published. Builds, types, linting and tests have not yet been executed. Do not rely on this branch for live tax reporting or production validation.

## Getting started

After the first approved release:

```sh
npm install greek-dev-kit
```

```ts
import { calculateVAT, normalizeGreek, getOrthodoxEaster } from 'greek-dev-kit';

calculateVAT('100.00', 24);
normalizeGreek('Θεσσαλονίκη');
getOrthodoxEaster(2026);
```

Individual entry points: `greek-dev-kit/validators`, `/text`, `/finance`, `/calendar`, `/addresses` and the Node-only `/mydata`.

## Documentation

See [API reference](docs/api.md), [sources and limitations](docs/sources.md), and [manual development and release instructions](CONTRIBUTING.md).

## License

Copyright © 2026 senecovian and contributors.

Licensed under the GNU Lesser General Public License version 2.1 only (LGPL-2.1-only). See [LICENSE](LICENSE). Use in proprietary applications is subject to LGPL compliance, including applicable redistribution and relinking requirements. No warranty is provided.
