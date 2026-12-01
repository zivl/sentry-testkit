import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/index.ts', 'src/browser.ts', 'src/jestMock.ts'],
  format: ['cjs', 'esm'],
  target: 'es2017',
  dts: { compilerOptions: { incremental: false } },
  cjsInterop: true,
  splitting: true,
  sourcemap: true,
  clean: true,
})
