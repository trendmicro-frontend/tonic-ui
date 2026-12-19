import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import { parse } from 'yaml';

const { jobs } = parse(readFileSync(new URL('../../../.github/workflows/ci-pr.yml', import.meta.url), 'utf8'));
const required = ['pr-build', 'pr-workspaces', 'pr-tooling', 'pr-e2e', 'pr-lint', 'pr-coverage'];

// These workflow predicates use the common JS/Actions subset of boolean expressions.
function runs(name, results, { fork = false, actor = 'contributor', cancelled = false } = {}) {
  const job = jobs[name];
  const success = () => [].concat(job.needs ?? []).every((key) => results[key] === 'success');
  const github = { actor, repository: 'owner/repo', event: { pull_request: { head: { repo: { full_name: fork ? 'fork/repo' : 'owner/repo' } } } } };
  if (!job.if) return success();
  return runInNewContext(job.if.replace(/^\$\{\{|\}\}$/g, ''), { github, success, always: () => true, cancelled: () => cancelled });
}

test('preview needs build and workspace success, not other checks; Dependabot never deploys', () => {
  const passed = { 'pr-build': 'success', 'pr-workspaces': 'success' };
  assert.equal(runs('pr-deploy', passed), true);
  assert.equal(runs('pr-deploy', passed, { actor: 'dependabot[bot]' }), false);
  for (const name of Object.keys(passed)) {
    for (const result of ['failure', 'cancelled', 'skipped', undefined]) {
      assert.equal(runs('pr-deploy', { ...passed, [name]: result }), false);
    }
  }
});

test('required jobs run on forks and same-repo PRs; reporting excludes forks and workflow cancellation', () => {
  for (const fork of [false, true]) {
    for (const name of required) assert.equal(runs(name, {}, { fork }), true, name);
    assert.equal(runs('pr-report', { 'pr-workspaces': 'failure' }, { fork }), !fork);
  }
  assert.equal(runs('pr-report', {}, { cancelled: true }), false);
});

test('dependent jobs reject unsuccessful or missing prerequisites before using artifacts', () => {
  for (const name of ['pr-workspaces', 'pr-tooling', 'pr-e2e', 'pr-coverage']) {
    const guard = jobs[name].steps[0].run;
    const run = (result, transfer) => spawnSync('bash', ['-ec', guard
      .replaceAll(/\$\{\{ needs\['(?:pr-workspaces|pr-build)'\]\.result \}\}/g, result)
      .replaceAll("${{ needs['pr-workspaces'].outputs.coverage }}", transfer)], { env: { BUILD_RESULT: result } }).status;
    assert.equal(run('success', 'success'), 0);
    for (const outcome of ['failure', 'cancelled', 'skipped', '']) {
      assert.notEqual(run(outcome, 'success'), 0, name);
      if (name === 'pr-coverage') assert.notEqual(run('success', outcome), 0);
    }
  }
});

test('the shared archive restores icon types, generated docs and public assets on each test runner', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'ci-inputs-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const source = join(root, 'source');
  const page = 'packages/react-docs/pages/styled-system/style-props/index.page.mdx';
  const files = ['packages/react/dist/index.js', 'packages/react-icons/@types/index.d.ts',
    'packages/react-docs/public/example.js', `${page}.template`];
  for (const file of files) {
    mkdirSync(dirname(join(source, file)), { recursive: true });
    writeFileSync(join(source, file), file);
  }
  const run = (step, cwd) => spawnSync('bash', ['-e', '-c', step.run], {
    cwd, env: { RUNNER_TEMP: root }, encoding: 'utf8',
  });
  const pack = jobs['pr-build'].steps.find(({ name }) => name === 'Package test inputs');
  assert.notEqual(run(pack, source).status, 0);
  writeFileSync(join(source, page), page);
  const packed = run(pack, source);
  assert.equal(packed.status, 0, packed.stderr);
  for (const name of ['pr-workspaces', 'pr-tooling', 'pr-e2e']) {
    const cwd = join(root, name);
    mkdirSync(cwd);
    const restore = jobs[name].steps.find((step) => step.name === 'Restore test inputs');
    const restored = run(restore, cwd);
    assert.equal(restored.status, 0, restored.stderr);
    for (const file of [...files, page]) assert.equal(readFileSync(join(cwd, file), 'utf8'), file);
  }
});

test('script failure still runs validation; failed browser setup stops E2E', () => {
  function simulate(name, failures) {
    const steps = {};
    const failed = [];
    const executed = [];
    for (const step of jobs[name].steps) {
      const enabled = step.if
        ? runInNewContext(step.if.replace(/^\$\{\{|\}\}$/g, ''), { steps, cancelled: () => false, failure: () => failed.length > 0 })
        : !failed.length;
      const command = step.run?.split(' 2>&1')[0];
      if (enabled) executed.push(command);
      const outcome = !enabled ? 'skipped' : failures.includes(command) ? 'failure' : 'success';
      if (step.id) steps[step.id] = { outcome };
      if (outcome === 'failure' && !step['continue-on-error']) failed.push(command);
    }
    return { executed, failed };
  }
  const tooling = ['yarn test:scripts', 'yarn validate-ai-tooling'];
  for (const failures of [[tooling[0]], [tooling[1]], tooling]) {
    const result = simulate('pr-tooling', failures);
    assert.deepEqual(result.failed, failures);
    assert.ok(result.executed.includes(tooling[1]));
  }
  const setup = 'yarn playwright install --with-deps chromium';
  const browser = simulate('pr-e2e', [setup]);
  assert.deepEqual(browser.failed, [setup]);
  assert.ok(!browser.executed.includes('yarn test:e2e'));
  assert.deepEqual(simulate('pr-e2e', ['yarn test:e2e']).failed, ['yarn test:e2e']);
});
