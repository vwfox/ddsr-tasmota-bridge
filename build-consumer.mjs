import * as esbuild from '/mnt/be46e9e8-fa36-463c-8885-99892ace2ab9/emf.services/ddsr-ts-client/node_modules/.pnpm/esbuild@0.28.0/node_modules/esbuild/lib/main.js';
await esbuild.build({
  entryPoints: ['consumer.ts'], bundle: true, platform: 'node', target: 'node22', format: 'esm',
  outfile: 'dist/consumer.mjs', nodePaths: ['/mnt/be46e9e8-fa36-463c-8885-99892ace2ab9/emf.services/ddsr-ts-client/examples/payment/node_modules'], logLevel: 'warning',
  banner: { js: "import { createRequire as __cr } from 'node:module'; const require = __cr(import.meta.url);" },
});
