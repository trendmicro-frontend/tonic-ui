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
  const consumers = ['workspaces', 'lint', 'tooling'];

  test(type + ': deployment requires every check, not just a successful build', () => {
    const required = ['build', ...consumers, 'coverage'].map(name => prefix + '-' + name);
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
    for (const name of ['build', ...consumers]) {
      const logs = step(name, 'Upload CI failure logs');
      assert.equal(logs.with.name, 'ci-logs-${{ github.job }}-${{ github.run_attempt }}');
    }
  });

  test(type + ': generated files survive transfer but a missing page fails packaging', t => {
    const root = mkdtempSync(join(tmpdir(), 'docs-ci-'));
    t.after(() => rmSync(root, { recursive: true, force: true }));
    const page = 'packages/react-docs/pages/styled-system/style-props/index.page.mdx';
    const files = ['packages/react/dist/index.js', 'packages/react-icons/@types/index.d.ts',
      'packages/react-docs/public/example.js', page + '.template'];
    for (const file of [...files, page]) {
      mkdirSync(dirname(join(root, file)), { recursive: true });
      if (file !== page) writeFileSync(join(root, file), file);
    }
    const env = { RUNNER_TEMP: root };
    const pack = step('build', 'Package test inputs').run;
    assert.notEqual(run(pack, root, env).status, 0);
    writeFileSync(join(root, page), page);
    const packed = run(pack, root, env);
    assert.equal(packed.status, 0, packed.stderr);
    for (const name of consumers) {
      const cwd = join(root, name);
      mkdirSync(cwd);
      const restore = step(name, 'Restore test inputs').run;
      assert.equal(run(restore, cwd, env).status, 0);
      for (const file of [...files, page]) assert.equal(readFileSync(join(cwd, file), 'utf8'), file);
    }
  });

  test(type + ': validation runs after failed scripts but not cancellation', () => {
    const scripts = step('tooling', 'Test scripts');
    const validate = step('tooling', 'Validate AI tooling');
    const steps = { [scripts.id]: { outcome: 'failure' } };
    for (const cancelled of [true, false]) {
      assert.equal(runInNewContext(validate.if.slice(3, -2), { steps, cancelled: () => cancelled }), !cancelled);
    }
    assert.equal(validate.env.VALIDATION_MCP, '1');
    assert.equal(validate.env.VALIDATION_BRANCH, type === 'branch' ? '${{ github.ref_name }}' : undefined);
  });

  test(type + ': Codecov uses the transferred workspace reports without the PR failure policy', () => {
    const coverage = job('coverage');
    assert.equal(coverage.needs, prefix + '-workspaces');
    const upload = job('workspaces').steps.find(item => item.with?.name === 'workspace-coverage');
    const download = coverage.steps.find(item => item.with?.name === upload.with.name);
    assert.equal(download.with.path, 'packages');
    const codecov = step('coverage', 'Upload coverage to Codecov');
    assert.ok(!codecov.with.fail_ci_if_error);
    assert.match(codecov.with.files, /packages\/react\/coverage\/lcov.info/);
  });
}
