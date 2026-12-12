# Greek Dev Kit

[Ελληνικά](/el/) | **English**

Greek Dev Kit is a TypeScript library for validating Greek identifiers, working with Greek text, calculating VAT and counting working days.

## Download and installation

Greek Dev Kit is available only on [GitHub](https://github.com/senecovian/greek-dev-kit). Download and extract the [ZIP archive](https://github.com/senecovian/greek-dev-kit/archive/refs/heads/main.zip) or clone the repository.

```sh
git clone --branch main https://github.com/senecovian/greek-dev-kit.git
cd greek-dev-kit
```

Local builds require Node.js 22.12 or later. Follow the [build and installation instructions](https://github.com/senecovian/greek-dev-kit/blob/main/CONTRIBUTING.en.md) to use the library in another project.

## Calculate VAT from a Greek price

```ts
import { calculateVAT, parseGreekNumber } from 'greek-dev-kit/finance';

const net = parseGreekNumber('19,99');
const invoice = calculateVAT(net, 24);
```

For a net price of €19.99 at 24%, `invoice.vat` is `'4.80'` and `invoice.gross` is `'24.79'`. Both amounts are decimal strings.

## Modules

In browsers and Node.js, import functions from `greek-dev-kit` or from the individual module.

| Modules | Use |
| --- | --- |
| `validators`, `privacy` | Validate and mask identifiers |
| `text`, `interchange` | Transliterate Greek, spell out numbers and convert CSV files and encodings |
| `finance`, `banking` | Calculate VAT and installments, work with Greek IBANs and RF references |
| `calendar` | Find holidays and calculate deadlines |
| `addresses`, `business` | Search your own address and business records |

Two imports require a Node.js server. Use `greek-dev-kit/registries` for GEMI and VIES lookups and `greek-dev-kit/mydata` for AADE requests. Keep credentials on the server.

Version 0.1.0 is under development. Local checks cannot establish whether an identifier was issued. The myDATA client validates a subset of AADE’s XML requirements.

[API reference](/api) | [Sources and limitations](/sources)

[License](https://github.com/senecovian/greek-dev-kit/blob/main/README.en.md#license)
