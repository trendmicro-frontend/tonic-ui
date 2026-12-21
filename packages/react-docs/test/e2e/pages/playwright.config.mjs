import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createE2EConfig } from '../../../../../test/e2e/config.mjs';
import { tests } from './index.mjs';

// `test/e2e/pages` -> `packages/react-docs`
const root = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');
// The docs server shares no build directory with a developer's `yarn dev` run.
const docsPort = Number(process.env.E2E_PAGES_PORT || 3129);
const prebuilt = process.env.E2E_PAGES_PREBUILT === '1';
const viteCli = prebuilt && resolve(dirname(createRequire(import.meta.url).resolve('vite/package.json')), 'bin/vite.js');

export default createE2EConfig(root, {
  testDir: '.',
  expect: { timeout: 30_000 },
  tests,
  baseURL: (target) => process.env.E2E_PAGES_URL && new URL(`${(process.env.TONIC_UI_REACT_DOCS_BASE_PATH || '').replace(/\/$/, '')}${target.path}`, process.env.E2E_PAGES_URL).href,
  servers: [
    {
      commands: prebuilt
        ? [`node "${viteCli}" preview --config test/e2e/pages/vite.config.mjs --outDir dist --base "\${TONIC_UI_REACT_DOCS_BASE_PATH:-/}" --host 127.0.0.1 --port ${docsPort} --strictPort`]
        : [
            'bash -c \'. ./tonic-ui.env && ./scripts/update-docs.sh\'',
            'TONIC_UI_REACT_DOCS_E2E=1 node ./scripts/build-search-index.mjs',
            `bash -c '. ./tonic-ui.env && TONIC_UI_REACT_DOCS_E2E=1 TONIC_UI_REACT_DOCS_DIST_DIR=.e2e/next node ./scripts/dev.mjs --port ${docsPort}'`,
          ],
      cwd: '.',
      wait: { stdout: /Local:\s+(?<E2E_PAGES_URL>https?:\/\/\S+)/ },
      timeout: 300_000,
    },
  ],
});
