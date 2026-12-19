import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { codecovRollupPlugin } from '@codecov/rollup-plugin';
import { babel } from '@rollup/plugin-babel';
import { nodeResolve } from '@rollup/plugin-node-resolve';
import dts from 'rollup-plugin-dts';

const pkg = createRequire(import.meta.url)('./package.json');
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const main = path.resolve(__dirname, 'src', 'index.ts');
const input = [main, path.resolve(__dirname, 'src', 'v2', 'index.js')];
const cjsOutputDirectory = path.resolve(__dirname, 'dist', 'cjs');
const esmOutputDirectory = path.resolve(__dirname, 'dist', 'esm');
const extensions = ['.js', '.jsx', '.ts', '.tsx', '.mjs'];
const isExternal = id => !id.startsWith('.') && !id.startsWith('/');

const babelPlugin = babel({
  configFile: './babel.config.js',
  babelHelpers: 'bundled',
  exclude: /node_modules/,
  extensions: extensions,
});

export default [
  {
    input,
    output: {
      dir: cjsOutputDirectory,
      format: 'cjs',

      // https://rollupjs.org/guide/en/#changed-defaults
      // https://rollupjs.org/guide/en/#outputinterop
      interop: 'auto',
      preserveModules: true,

      // The `@tonic-one/theme` package mixed default and named exports. See `output.exports` for more info.
      //
      // https://rollupjs.org/guide/en/#outputexports
      // As with regular entry points, files that mix default and named exports will produce warnings.
      // You can avoid the warnings by forcing all files to use named export mode via output.exports: "named".
      // In that case, the default export needs to be accessed via the .default property of the export.
      exports: 'named',
    },
    external: isExternal,
    plugins: [
      babelPlugin,
      nodeResolve({ extensions }),
      // Put the Codecov rollup plugin after all other plugins
      codecovRollupPlugin({
        enableBundleAnalysis: process.env.CODECOV_TOKEN !== undefined,
        bundleName: pkg.name,
        uploadToken: process.env.CODECOV_TOKEN,
      }),
    ],
  },
  {
    input,
    output: {
      dir: esmOutputDirectory,
      format: 'esm',
      preserveModules: true,
    },
    external: isExternal,
    plugins: [
      babelPlugin,
      nodeResolve({ extensions }),
      // Put the Codecov rollup plugin after all other plugins
      codecovRollupPlugin({
        enableBundleAnalysis: process.env.CODECOV_TOKEN !== undefined,
        bundleName: pkg.name,
        uploadToken: process.env.CODECOV_TOKEN,
      }),
    ],
  },
  {
    input: main,
    output: [{ file: 'dist/index.d.ts', format: 'es' }],
    plugins: [
      dts(),
    ],
  }
];
