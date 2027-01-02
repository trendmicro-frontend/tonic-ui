import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import { parse } from 'yaml';

const workflow = type => parse(readFileSync(new URL(`../../../.github/workflows/ci-${type}.yml`, import.meta.url), 'utf8'));
const run = (script, cwd, env) => spawnSync('bash', ['-eo', 'pipefail', '-c', script], { cwd, env, encoding: 'utf8' });

test('the daily documentation build still runs on the default branch', () => {
  const { on } = workflow('branch');
  assert.deepEqual(on.schedule, [{ cron: '0 0 * * *' }]);
  assert.deepEqual(on.push.branches, ['main']);
});

for (const [type, prefix] of [['branch', 'ci'], ['tag', 'tag']]) {
  const { jobs, defaults } = workflow(type);
  const job = name => jobs[prefix + '-' + name];
  const step = (name, label) => job(name).steps.find(item => item.name === label);
  const consumers = ['check-tooling', 'test-workspaces'];

  test(type + ': deployment requires every check, not just a successful build', () => {
    const required = ['lint', 'build', ...consumers, 'coverage'].map(name => prefix + '-' + name);
    assert.equal(job('lint').needs, undefined);
    assert.equal(job('build').needs, prefix + '-lint');
    assert.equal(job('build').if, undefined);
    assert.ok(!job('lint').steps.some(({ name }) => name === 'Download test inputs' || name === 'Restore test inputs'));
    assert.equal(step('test-workspaces', 'Test workspaces').run, 'node scripts/test-workspaces.mjs --verbose 2>&1 | tee "$CI_LOG_DIR/test-workspaces.log"');
    assert.deepEqual(new Set(job('deploy').needs), new Set(required));
    // The implicit success() condition blocks deployment on failure, cancellation or a skipped check.
    assert.equal(job('deploy').if, undefined);
    for (const name of consumers) assert.equal(job(name).needs, prefix + '-build');
    for (const id of required) {
      assert.ok(!jobs[id]['continue-on-error']);
      for (const item of jobs[id].steps) {
        if (item['continue-on-error']) assert.equal(item.name, 'Upload CI failure logs');
      }
    }
    assert.equal(defaults.run.shell, 'bash');
    const install = step('build', 'Install packages');
    assert.match(install.run, /yarn install --immutable/);
    assert.equal(step('build', 'Upload artifact').with.overwrite, true);
    for (const name of ['lint', 'build', ...consumers]) {
      const logs = step(name, 'Upload CI failure logs');
      assert.equal(logs.with.name, 'ci-logs-${{ github.job }}-${{ github.run_attempt }}');
    }
  });

  test(type + ': generated files survive transfer but a missing page fails packaging', t => {
    const root = mkdtempSync(join(tmpdir(), 'docs-ci-'));
    t.after(() => rmSync(root, { recursive: true, force: true }));
    const styleProps = 'packages/react-docs/pages/styled-system/style-props/index.page.mdx';
    const catalog = 'packages/react-docs/pages/contributing/ai-contributing-skills/index.page.mdx';
    const marketplace = 'packages/react-docs/pages/getting-started/ai-skill-marketplace/index.page.mdx';
    const files = ['packages/react/dist/index.js', 'packages/react-icons/@types/index.d.ts',
      'packages/react-docs/public/example.js', ...[styleProps, catalog, marketplace].map(page => page + '.template'),
      styleProps, catalog];
    for (const file of files) {
      mkdirSync(dirname(join(root, file)), { recursive: true });
      writeFileSync(join(root, file), file);
    }
    const env = { RUNNER_TEMP: root };
    const pack = step('build', 'Package test inputs').run;
    assert.notEqual(run(pack, root, env).status, 0);
    writeFileSync(join(root, marketplace), marketplace);
    const packed = run(pack, root, env);
    assert.equal(packed.status, 0, packed.stderr);
    for (const name of consumers) {
      const cwd = join(root, name);
      mkdirSync(cwd);
      const restore = step(name, 'Restore test inputs').run;
      assert.equal(run(restore, cwd, env).status, 0);
      for (const file of [...files, marketplace]) assert.equal(readFileSync(join(cwd, file), 'utf8'), file);
    }
  });

  test(type + ': validation runs after failed scripts but not cancellation', () => {
    const scripts = step('check-tooling', 'Test scripts');
    const validate = step('check-tooling', 'Validate AI tooling');
    const steps = { [scripts.id]: { outcome: 'failure' } };
    for (const cancelled of [true, false]) {
      assert.equal(runInNewContext(validate.if.slice(3, -2), { steps, cancelled: () => cancelled }), !cancelled);
    }
    assert.equal(validate.env.VALIDATION_MCP, '1');
    assert.equal(validate.env.VALIDATION_BRANCH, type === 'branch' ? '${{ github.ref_name }}' : undefined);
  });
}

for (const [type, prefix] of [['pr', 'pr'], ['branch', 'ci'], ['tag', 'tag']]) {
  test(type + ': Codecov receives every transferred workspace LCOV report', t => {
    const { jobs } = workflow(type);
    const coverage = jobs[prefix + '-coverage'];
    assert.equal(coverage.needs, prefix + '-test-workspaces');
    const upload = jobs[coverage.needs].steps.find(item => item.with?.name === 'workspace-coverage');
    const download = coverage.steps.find(item => item.with?.name === upload.with.name);
    assert.equal(upload.with.path, 'packages/*/coverage/lcov.info');
    assert.equal(download.with.path, 'packages');
    const reports = coverage.steps.find(item => item.id === 'reports');
    const codecov = coverage.steps.find(item => item.name === 'Upload coverage to Codecov');
    assert.equal(codecov.with.fail_ci_if_error ?? false, type === 'pr');
    assert.equal(codecov.with.disable_search, true);
    assert.equal(codecov.with.files, '${{ steps.reports.outputs.files }}');

    const root = mkdtempSync(join(tmpdir(), 'coverage-ci-'));
    t.after(() => rmSync(root, { recursive: true, force: true }));
    const env = { ...coverage.env, GITHUB_OUTPUT: join(root, 'output') };
    assert.notEqual(run(reports.run, root, env).status, 0);
    const workspaces = [
      'changelog-github', 'codemod', 'eslint-plugin', 'mcp', 'react', 'react-base', 'react-docs',
      'react-hooks', 'react-icons', 'styled-system', 'theme', 'utils', 'new-workspace',
    ];
    const paths = workspaces.map(name => `./packages/${name}/coverage/lcov.info`);
    for (const file of [...paths, './coverage/lcov.info']) {
      mkdirSync(dirname(join(root, file)), { recursive: true });
      writeFileSync(join(root, file), 'TN:\n');
    }
    const result = run(reports.run, root, env);
    assert.equal(result.status, 0, result.stderr);
    const output = readFileSync(env.GITHUB_OUTPUT, 'utf8').trim();
    assert.match(output, /^files=/);
    assert.deepEqual(output.slice('files='.length).split(',').sort(), paths.sort());

    if (type === 'pr') {
      rmSync(join(root, 'packages/react/coverage/lcov.info'));
      assert.notEqual(run(reports.run, root, env).status, 0);
    }
  });
}
