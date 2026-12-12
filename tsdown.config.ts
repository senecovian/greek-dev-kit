import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    validators: 'src/validators/index.ts',
    text: 'src/text/index.ts',
    finance: 'src/finance/index.ts',
    calendar: 'src/calendar/index.ts',
    addresses: 'src/addresses/index.ts',
    banking: 'src/banking/index.ts',
    business: 'src/business/index.ts',
    privacy: 'src/privacy/index.ts',
    interchange: 'src/interchange/index.ts',
    registries: 'src/registries/index.ts',
    mydata: 'src/mydata/index.ts'
  },
  format: ['esm', 'cjs'],
  platform: 'neutral',
  fixedExtension: true,
  dts: true,
  clean: true,
  target: 'es2022',
  external: ['fast-xml-parser']
});
