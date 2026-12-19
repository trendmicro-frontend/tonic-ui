import assert from 'node:assert/strict';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { pathToFileURL } from 'node:url';
import { rollup } from 'rollup';
import configs from '../rollup.config.mjs';

for (const format of ['cjs', 'esm']) {
  test(format + ' exposes the v2 theme factory', async (t) => {
    const { output, ...options } = configs.find(config => config.output.format === format);
    const dir = await mkdtemp(path.join(tmpdir(), 'theme-'));
    t.after(() => rm(dir, { recursive: true, force: true }));
    const bundle = await rollup(options);
    t.after(() => bundle.close());
    await bundle.write({ ...output, dir });

    const entry = path.join(dir, 'v2', 'index.js');
    await writeFile(path.join(dir, 'package.json'), JSON.stringify({
      type: format === 'esm' ? 'module' : 'commonjs',
    }));
    const { default: createTheme } = format === 'esm'
      ? await import(pathToFileURL(entry).href)
      : createRequire(import.meta.url)(entry);
    assert.equal(createTheme('px').fontSizes.md, '16px');
    assert.equal(createTheme('rem').fontSizes.md, '1rem');
  });
}
