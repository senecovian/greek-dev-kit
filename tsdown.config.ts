import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    validators: 'src/validators/index.ts',
    text: 'src/text/index.ts',
    finance: 'src/finance/index.ts',
    calendar: 'src/calendar/index.ts',
    addresses: 'src/addresses/index.ts',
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
