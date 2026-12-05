import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test, { describe } from 'node:test';

const runner = fileURLToPath(new URL('../scripts/run.mjs', import.meta.url));

// Every fixture starts from the real runner plus one known shell test, so a
// missing suite is a test failure and never a silent pass.
function createFixture() {
  const root = mkdtempSync(join(tmpdir(), 'script-discovery-'));
  for (const directory of [
    'test/scripts', 'test/__tests__', 'scripts/__tests__', 'scripts/ci/__tests__',
    'scripts/pr-preview/__tests__', 'scripts/release/__tests__', 'internal/skills', 'plugins',
  ]) {
    mkdirSync(join(root, directory), { recursive: true });
  }
  cpSync(runner, join(root, 'test/scripts/run.mjs'));
  writeFileSync(join(root, 'scripts/pr-preview/__tests__/baseline.test.sh'), 'exit 0\n');
  return root;
}

const add = (root, path, body) => {
  const file = join(root, path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, body);
  return file;
};

const run = (root, ...args) => {
  const env = { ...process.env, CI: 'true', NO_COLOR: '1' };
  delete env.NODE_TEST_CONTEXT;
  return spawnSync(process.execPath, [join(root, 'test/scripts/run.mjs'), ...args], {
    cwd: root, encoding: 'utf8', env, timeout: 20000,
  });
};

const passing = name => `import { it } from 'node:test'; it(${JSON.stringify(name)}, () => {});`;

const recording = `import { appendFileSync } from 'node:fs';
import { relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { it } from 'node:test';
const name = relative(process.cwd(), fileURLToPath(import.meta.url)).split(sep).join('/');
it(name, () => appendFileSync('node-tests.txt', name + '\\n'));`;

describe('test / script discovery', () => {
  test('discovers each script, contributor, plugin, and test infrastructure file once', () => {
    const root = createFixture();
    try {
      const log = join(root, 'node-tests.txt');
      const fixtures = [
        'scripts/__tests__/composition.test.mjs',
        "scripts/__tests__/quote's-\u2028-\u2029.test.mjs",
        'scripts/ci/__tests__/report.test.mjs',
        'scripts/release/__tests__/assets.test.mjs',
        'scripts/new-tool/nested/__tests__/future.test.mjs',
        'test/__tests__/infrastructure.test.mjs',
        'internal/skills/demo/scripts/__tests__/contributor.test.mjs',
        'internal/skills/demo/extra/scripts/__tests__/future.test.mjs',
        'plugins/demo/__tests__/root.test.mjs',
        'plugins/demo/__tests__/nested/future.test.mjs',
        'plugins/demo/scripts/__tests__/script.test.mjs',
        'plugins/demo/skills/demo/scripts/__tests__/lookup.test.mjs',
      ];
      for (const path of fixtures) {
        add(root, path, recording);
      }
      const result = run(root);
      assert.equal(result.status, 0, result.stderr + result.stdout);
      assert.deepEqual(readFileSync(log, 'utf8').trim().split('\n').sort(), fixtures.sort());
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  test('excludes hidden, dependency, symlinked, and outside paths', () => {
    const root = createFixture();
    try {
      const log = join(root, 'node-tests.txt');
      add(root, 'scripts/ci/__tests__/kept.test.mjs', recording);
      const rejected = "throw new Error('excluded path was traversed');";
      for (const path of [
        'scripts/ci/.hidden.test.mjs',
        'scripts/.hidden/ignored.test.mjs',
        'scripts/node_modules/pkg/__tests__/ignored.test.mjs',
        'plugins/demo/.hidden/__tests__/ignored.test.mjs',
        'plugins/demo/node_modules/pkg/__tests__/ignored.test.mjs',
        'plugins/demo/scripts/ignored.test.mjs',
        'internal/skills/.hidden/scripts/__tests__/ignored.test.mjs',
        'internal/skills/node_modules/pkg/scripts/__tests__/ignored.test.mjs',
        'test/__tests__/.hidden.test.mjs',
        'outside/scripts/__tests__/ignored.test.mjs',
        'packages/example/scripts/__tests__/ignored.test.mjs',
      ]) {
        add(root, path, rejected);
      }
      mkdirSync(join(root, 'outside/scripts/__tests__'), { recursive: true });
      symlinkSync(join(root, 'outside'), join(root, 'scripts/linked'));
      symlinkSync(join(root, 'outside'), join(root, 'internal/skills/linked'));
      symlinkSync(join(root, 'outside'), join(root, 'plugins/demo/linked'));
      symlinkSync(join(root, 'outside'), join(root, 'scripts/__tests__/directory.test.mjs'));
      const result = run(root);
      assert.equal(result.status, 0, result.stderr + result.stdout);
      assert.deepEqual(readFileSync(log, 'utf8').trim().split('\n'), ['scripts/ci/__tests__/kept.test.mjs']);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  test('forwards Node test options without skipping shell tests', () => {
    const root = createFixture();
    try {
      add(root, 'scripts/ci/__tests__/report.test.mjs', `import { it } from 'node:test';
it('excluded case', () => { throw new Error('filter was ignored'); });
it('selected case', () => {});`);
      const log = join(root, 'shell-tests.txt');
      add(root, 'scripts/release/__tests__/selected.test.sh', `printf 'ran\\n' > '${log}'\n`);
      const result = run(root, '--test-name-pattern=selected case');
      assert.equal(result.status, 0, result.stderr + result.stdout);
      assert.equal(readFileSync(log, 'utf8'), 'ran\n');
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  test('runs shell tests in order and stops at the first failure', () => {
    const root = createFixture();
    try {
      add(root, 'scripts/ci/__tests__/passing.test.mjs', passing('passing test'));
      const log = join(root, 'shell-tests.txt');
      const preview = (file, exitCode) => add(root, `scripts/pr-preview/__tests__/${file}.test.sh`,
        `printf '%s\\n' '${file}' >> '${log}'\nexit ${exitCode}\n`);
      preview('first', 7);
      preview('second', 0);
      let result = run(root);
      assert.equal(result.status, 7, result.stderr + result.stdout);
      assert.equal(readFileSync(log, 'utf8'), 'first\n');
      preview('first', 0);
      preview('second', 1);
      writeFileSync(log, '');
      result = run(root);
      assert.equal(result.status, 1, result.stderr + result.stdout);
      assert.equal(readFileSync(log, 'utf8'), 'first\nsecond\n');
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  test('a Node failure stops the run before any shell test starts', () => {
    const root = createFixture();
    try {
      const log = join(root, 'shell-tests.txt');
      add(root, 'scripts/pr-preview/__tests__/preview.test.sh', `printf 'ran\\n' > '${log}'\n`);
      add(root, 'scripts/ci/__tests__/failure.test.mjs', "throw new Error('node test failure');");
      const result = run(root);
      assert.equal(result.status, 1, result.stderr + result.stdout);
      assert.match(result.stderr + result.stdout, /node test failure/);
      assert.throws(() => readFileSync(log, 'utf8'));
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  test('fails when no Node or no shell test is discovered', () => {
    const nodeMissing = createFixture();
    try {
      rmSync(join(nodeMissing, 'scripts/ci/__tests__'), { recursive: true });
      const result = run(nodeMissing);
      assert.equal(result.status, 1, result.stderr + result.stdout);
      assert.match(result.stderr, /No script tests found/);
    } finally {
      rmSync(nodeMissing, { recursive: true, force: true });
    }
    const shellMissing = createFixture();
    try {
      add(shellMissing, 'scripts/ci/__tests__/passing.test.mjs', passing('passing test'));
      rmSync(join(shellMissing, 'scripts/pr-preview/__tests__'), { recursive: true });
      const result = run(shellMissing);
      assert.equal(result.status, 1, result.stderr + result.stdout);
      assert.match(result.stderr, /No script shell tests found/);
    } finally {
      rmSync(shellMissing, { recursive: true, force: true });
    }
  });
});
