import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const docs = path.resolve(import.meta.dirname, '../..');
const legacyBundling = /raw-loader(?:\?[^!]+)?!|--webpack\b|\bwebpack['"]?\s*:\s*true\b/;

test('rejects inline loaders and webpack overrides, not SVGR or raw queries', () => {
  assert.match("import source from '!!raw-loader!./demo';", legacyBundling);
  assert.match('next build --webpack', legacyBundling);
  assert.match('next({ dev: true, webpack: true })', legacyBundling);
  assert.doesNotMatch("import source from './demo.js?raw';", legacyBundling);
  assert.doesNotMatch("loaders: ['@svgr/webpack']", legacyBundling);
});

test('docs sources and Next entry points stay compatible with Turbopack', () => {
  const files = ['package.json', 'next.config.mjs', 'scripts/dev.mjs', 'scripts/e2e-server.mjs'];
  for (const dir of ['pages', 'components', 'experiments', 'hooks', 'icons', 'sandbox', 'utils', 'scripts/mdx']) {
    for (const file of readdirSync(path.join(docs, dir), { recursive: true })) {
      if (/\.(?:[cm]?jsx?|mdx?)(?:\.template)?$/.test(file)) {
        files.push(path.join(dir, file));
      }
    }
  }
  for (const file of files) {
    assert.doesNotMatch(readFileSync(path.join(docs, file), 'utf8'), legacyBundling, file);
  }
});
