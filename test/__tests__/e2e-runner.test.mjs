import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const runner = fileURLToPath(new URL('../e2e/run.mjs', import.meta.url));
const react = 'packages/react/test/e2e/playwright.config.mjs';
const examples = 'examples/cdn-with-local-fallback/test/e2e/playwright.config.mjs';
const demos = 'packages/react-docs/test/e2e/demos/playwright.config.mjs';
const pages = 'packages/react-docs/test/e2e/pages/playwright.config.mjs';

function run(args, mode) {
  const root = mkdtempSync(join(tmpdir(), 'e2e-runner-'));
  try {
    const runnerDir = join(root, 'test/e2e');
    const cliDir = join(root, 'node_modules/@playwright/test');
    const log = join(root, 'calls.jsonl');
    mkdirSync(runnerDir, { recursive: true });
    mkdirSync(cliDir, { recursive: true });
    cpSync(runner, join(runnerDir, 'run.mjs'));
    writeFileSync(join(cliDir, 'package.json'), JSON.stringify({ exports: { './cli': './cli.cjs' } }));
    writeFileSync(join(cliDir, 'cli.cjs'), `
      const { appendFileSync } = require('node:fs');
      appendFileSync(process.env.CALL_LOG, JSON.stringify({
        args: process.argv.slice(2), mode: process.env.E2E_NODE_ENV ?? null,
      }) + '\\n');
    `);
    const env = { ...process.env, CALL_LOG: log };
    if (mode === undefined) delete env.E2E_NODE_ENV;
    else env.E2E_NODE_ENV = mode;
    const result = spawnSync(process.execPath, [join(runnerDir, 'run.mjs'), ...args], {
      cwd: root, encoding: 'utf8', env, timeout: 20000,
    });
    assert.equal(result.status, 0, result.stderr);
    return readFileSync(log, 'utf8').trim().split('\n').map(line => JSON.parse(line));
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

test('default and explicit all run each docs config once', () => {
  for (const args of [[], ['all']]) {
    const calls = run(args);
    assert.deepEqual(calls.map(call => call.args), [
      ['test', '--config', react],
      ['test', '--config', react],
      ['test', '--config', examples],
      ['test', '--config', demos],
      ['test', '--config', pages],
    ]);
    assert.deepEqual(calls.slice(0, 2).map(call => call.mode), ['development', 'production']);
  }
});

test('docs selections run only their requested configs and forward options', () => {
  for (const [suite, configs] of [
    ['docs', [demos, pages]],
    ['docs:demos', [demos]],
    ['docs:pages', [pages]],
  ]) {
    const calls = run([suite, '--project', 'chromium'], 'production');
    assert.deepEqual(calls, configs.map(config => ({
      args: ['test', '--config', config, '--project', 'chromium'],
      mode: 'production',
    })));
  }
});
