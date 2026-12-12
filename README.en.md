# Greek Dev Kit

[Ελληνικά](README.md) | **English**

A TypeScript library for applications in the Greek market.

The core utilities are designed for Node.js and browsers without imported runtime libraries. The myDATA integration is server-side only.

## Features

- AFM, AMKA, IBAN and postal-code format validation.
- Greeklish conversion, accent removal and text normalization.
- Decimal VAT calculations and currency formatting.
- Orthodox Easter, public holidays and working days.
- Address and postal-code search using caller-supplied data.
- AADE myDATA integration over XML.

## Get Greek Dev Kit from GitHub

The source code is available exclusively through [GitHub](https://github.com/senecovian/greek-dev-kit). Download the [ZIP archive](https://github.com/senecovian/greek-dev-kit/archive/refs/heads/main.zip) or clone the repository:

```sh
git clone --branch main https://github.com/senecovian/greek-dev-kit.git
cd greek-dev-kit
```

Extract the ZIP archive if you downloaded it instead. For local builds and installation into another application, follow the [local development instructions](CONTRIBUTING.en.md). Node.js 22.12 or later is required.

## Usage

```ts
import { calculateVAT, normalizeGreek, getOrthodoxEaster } from 'greek-dev-kit';

calculateVAT('100.00', 24);
normalizeGreek('Θεσσαλονίκη');
getOrthodoxEaster(2026);
```

Individual entry points: `greek-dev-kit/validators`, `/text`, `/finance`, `/calendar`, `/addresses`, `/banking`, `/business`, `/privacy`, `/interchange`, `/registries` and `/mydata` (Node.js only).

## Documentation

See the [API reference](docs/api.md), [sources and limitations](docs/sources.md), and [contribution and release guide](CONTRIBUTING.en.md).

## Limitations

Version 0.1.0 is under development. Functional correctness and myDATA specification compliance have not been fully verified. Production use is not yet recommended.

Structural validation does not establish that an identifier has been issued. No postal-code database is bundled.

## License

Copyright © 2026 senecovian and contributors.

Greek Dev Kit is licensed under **GNU LGPL version 2.1 only, with a linking and bundling exception**.

Commercial and closed-source applications may use and bundle the library without disclosing their independent application code or providing relinking capabilities. When distributing Greek Dev Kit, the obligations concerning the library itself still apply, including making its corresponding source and any modifications available. Third-party licenses remain applicable.

See [LICENSE](LICENSE) and the [linking and bundling exception](#linking-and-bundling-exception) below for the binding terms. No warranty is provided.

### Linking and bundling exception

<details>
<summary>Full exception text</summary>

Copyright (c) 2026 senecovian and contributors.

The Greek Dev Kit library is licensed under the GNU Lesser General Public License, version 2.1 only, as reproduced in the accompanying LICENSE file, together with the following additional permission granted by the copyright holders of Greek Dev Kit.

You may combine the Library with independent application code by static or dynamic linking, importing, bundling, tree-shaking, transpiling or minifying, and may distribute the resulting application or bundle under license terms of your choice, including proprietary terms. For such a combination, you are exempt from the additional requirements of Section 6 of the LGPL version 2.1. In particular, you need not disclose the source code of independent application code, provide its object files for relinking, or permit reverse engineering or replacement of the Library in the combined application solely because it uses the Library.

An independent application is a work that uses the Library but is not otherwise derived from the Library. This permission does not change the license of the Library itself or of modifications to it. When distributing the Library or a modified version of it, whether separately or as part of a combined application, you must preserve its applicable copyright and license notices, include a copy of the LGPL version 2.1 and this exception, and make the complete corresponding source code of the distributed Library, including your modifications and the scripts needed to build it, available under the LGPL version 2.1 in accordance with Sections 1, 2 and 4, as applicable. This requirement concerns the Library, not independent application code.

This exception grants permission only for copyright interests that the granting copyright holders are entitled to license. It does not change the license obligations of third-party components or remove obligations arising for reasons other than the use of the Library.

A person modifying the Library may extend this exception to their modifications, but is not required to do so. If they do not extend the exception, the modified Library must be identified accordingly.

Read this exception together with LICENSE. The original LGPL version 2.1 text is unchanged.

</details>
