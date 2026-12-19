import assert from 'node:assert/strict';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { pathToFileURL } from 'node:url';

test('package releases and source-only edits preserve delivered bytes but token changes do not', async t => {
  const root = mkdtempSync(join(tmpdir(), 'inventory-freshness-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  mkdirSync(join(root, 'lib'));
  const helper = join(root, 'lib/snapshot.mjs');
  copyFileSync(new URL('../lib/snapshot.mjs', import.meta.url), helper);
  const { updateSnapshot, isFresh } = await import(pathToFileURL(helper));
  const file = join(root, 'tokens.json');
  const record = join(root, 'inventory-freshness.json');
  const current = {
    meta: { themeVersion: '1.0.0', reactVersion: '1.0.0', sourceHashes: { theme: 'abc' }, units: ['rem'] },
    tokens: [{ path: 'space', values: { light: '1rem' } }],
  };
  updateSnapshot(file, file, null, current);
  const bytes = readFileSync(file, 'utf8');
  const delivered = JSON.parse(bytes);
  const initial = readFileSync(record, 'utf8');
  current.meta.reactVersion = '1.0.1';
  assert.equal(isFresh(delivered, current), true);
  updateSnapshot(file, file, delivered, current);
  assert.equal(readFileSync(record, 'utf8'), initial);
  assert.equal(isFresh(delivered, current, true), true);
  const external = join(root, 'copy.json');
  copyFileSync(file, external);
  current.meta.sourceHashes.theme = 'source-only';
  assert.equal(isFresh(delivered, current, true), false);
  updateSnapshot(external, file, delivered, current);
  const refreshed = JSON.parse(readFileSync(external, 'utf8'));
  assert.deepEqual(refreshed, current);
  assert.equal(isFresh(refreshed, current, true), true);
  assert.equal(readFileSync(record, 'utf8'), initial);
  assert.equal(readFileSync(file, 'utf8'), bytes);
  current.meta.themeVersion = '1.0.1';
  current.meta.sourceHashes.theme = 'def';
  assert.equal(isFresh(delivered, current), false);
  updateSnapshot(file, file, delivered, current);
  assert.equal(isFresh(delivered, current), true);
  assert.equal(readFileSync(file, 'utf8'), bytes);
  const corrupted = JSON.parse(bytes);
  corrupted.meta.sourceHashes.theme = 'tampered';
  assert.equal(isFresh(corrupted, current), false);
  current.meta.units.push('px');
  assert.equal(isFresh(delivered, current), false);
  current.meta.units.pop();
  current.tokens[0].values.light = '2rem';
  assert.equal(isFresh(delivered, current), false);
  updateSnapshot(file, file, delivered, current);
  assert.deepEqual(JSON.parse(readFileSync(file, 'utf8')), current);
});
