import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import { parse } from 'yaml';

const workflow = parse(readFileSync(new URL('../../../.github/workflows/ci-pr.yml', import.meta.url), 'utf8'));
const { jobs } = workflow;
const buildConsumers = ['pr-check-tooling', 'pr-test-e2e', 'pr-test-workspaces'];
const required = ['pr-lint', 'pr-build', ...buildConsumers, 'pr-coverage'];

// These workflow predicates use the common JS/Actions subset of boolean expressions.
function runs(name, needs, { payload = {}, fork = false, actor = 'contributor', cancelled = false } = {}) {
  const job = jobs[name];
  const success = () => [].concat(job.needs ?? []).every((key) => needs[key]?.result === 'success');
  const github = { actor, repository: 'owner/repo', event: { ...payload, pull_request: { head: { repo: { full_name: fork ? 'fork/repo' : 'owner/repo' } } } } };
  if (!job.if) return success();
  return runInNewContext(job.if.replace(/^\$\{\{|\}\}$/g, ''), { github, needs, success, always: () => true, cancelled: () => cancelled });
}

function simulate(name, failures) {
  const steps = {};
  const failed = [];
  const executed = [];
  for (const step of jobs[name].steps) {
    const enabled = step.if
      ? runInNewContext(step.if.replace(/^\$\{\{|\}\}$/g, ''), { steps, cancelled: () => false, failure: () => failed.length > 0 })
      : !failed.length;
    const command = step.run?.split(' 2>&1')[0] ?? step.with?.name;
    if (enabled) executed.push(command);
    const outcome = !enabled ? 'skipped' : failures.includes(command) ? 'failure' : 'success';
    if (step.id) steps[step.id] = { outcome };
    if (outcome === 'failure' && !step['continue-on-error']) failed.push(command);
  }
  return { executed, failed, steps };
}

test('coverage transfer failure is retriable without blocking preview after successful tests', () => {
  function workspace(failures) {
    const { steps, failed } = simulate('pr-test-workspaces', failures);
    const outputs = {};
    for (const key of ['tests', 'coverage']) {
      outputs[key] = runInNewContext(jobs['pr-test-workspaces'].outputs[key].slice(3, -2), { steps });
    }
    return { result: failed.length ? 'failure' : 'success', outputs };
  }
  const transfer = workspace(['workspace-coverage']);
  assert.equal(transfer.result, 'failure');
  assert.equal(transfer.outputs.coverage, 'failure');
  const build = { result: 'success' };
  for (const runner of [workspace([]), transfer]) {
    const needs = { 'pr-build': build, 'pr-test-workspaces': runner };
    assert.equal(runs('pr-deploy', needs), true);
    assert.equal(runs('pr-deploy', needs, { actor: 'dependabot[bot]' }), false);
    assert.equal(runs('pr-deploy', needs, { cancelled: true }), false);
    for (const result of ['failure', 'cancelled', 'skipped', undefined]) {
      assert.equal(runs('pr-deploy', { ...needs, 'pr-build': { result } }), false);
      if (result !== 'failure') {
        assert.equal(runs('pr-deploy', { ...needs, 'pr-test-workspaces': { ...runner, result } }), false);
      }
      const outputs = { ...runner.outputs, tests: result };
      assert.equal(runs('pr-deploy', { ...needs, 'pr-test-workspaces': { ...runner, outputs } }), false);
    }
  }
  for (const runner of [workspace(['node scripts/test-workspaces.mjs --verbose']), workspace(['test-inputs']), { ...workspace([]), result: 'failure' }]) {
    assert.equal(runs('pr-deploy', { 'pr-build': build, 'pr-test-workspaces': runner }), false);
  }
});

test('required jobs run on forks and same-repo PRs; reporting excludes forks and workflow cancellation', () => {
  for (const fork of [false, true]) {
    for (const name of required) {
      assert.equal(runs(name, {}, { fork }), true, name);
      assert.ok(jobs['pr-report'].needs.includes(name), name);
    }
    assert.equal(runs('pr-report', { 'pr-test-workspaces': { result: 'failure' } }, { fork }), !fork);
  }
  assert.equal(runs('pr-report', {}, { cancelled: true }), false);
});

test('build fails before checkout when the required lint result is unsuccessful or missing', () => {
  const build = jobs['pr-build'];
  assert.equal(build.needs, 'pr-lint');
  assert.equal(jobs['pr-lint'].needs, undefined);
  assert.ok(!jobs['pr-lint'].steps.some(({ name }) => name === 'Download test inputs' || name === 'Restore test inputs'));
  const guard = build.steps[0];
  for (const result of ['success', 'failure', 'skipped', 'cancelled', undefined]) {
    const needs = { 'pr-lint': { result } };
    assert.equal(runs('pr-build', needs), true);
    assert.equal(runs('pr-build', needs, { cancelled: true }), false);
    const env = Object.fromEntries(Object.entries(guard.env).map(([key, value]) =>
      [key, runInNewContext(value.slice(3, -2), { needs }) ?? '']));
    const { status } = spawnSync('bash', ['-e', '-c', guard.run], { env });
    assert.equal(status, result === 'success' ? 0 : 1, result);
  }
});

test('dependent jobs reject unsuccessful or missing prerequisites before using artifacts', () => {
  for (const name of [...buildConsumers, 'pr-coverage']) {
    const guard = jobs[name].steps[0].run;
    const run = (result, transfer) => spawnSync('bash', ['-ec', guard
      .replaceAll(/\$\{\{ needs\['(?:pr-test-workspaces|pr-build)'\]\.result \}\}/g, result)
      .replaceAll("${{ needs['pr-test-workspaces'].outputs.coverage }}", transfer)], { env: { BUILD_RESULT: result } }).status;
    assert.equal(run('success', 'success'), 0);
    for (const outcome of ['failure', 'cancelled', 'skipped', '']) {
      assert.notEqual(run(outcome, 'success'), 0, name);
      if (name === 'pr-coverage') assert.notEqual(run('success', outcome), 0);
    }
  }
});

test('the shared archive restores icon types, generated docs and public assets before tests', (t) => {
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
  for (const name of buildConsumers) {
    const cwd = join(root, name);
    mkdirSync(cwd);
    const { needs, steps } = jobs[name];
    assert.equal(needs, 'pr-build');
    const beforeChecks = steps.slice(0, steps.findIndex(({ run }) => run?.startsWith('yarn ') || run?.startsWith('node scripts/test-workspaces.mjs')));
    const download = beforeChecks.findIndex((step) => step.with?.name === 'test-inputs');
    assert.notEqual(download, -1, name);
    const restore = beforeChecks.slice(download + 1).find((step) => step.name === 'Restore test inputs');
    const restored = run(restore, cwd);
    assert.equal(restored.status, 0, restored.stderr);
    for (const file of [...files, page]) assert.equal(readFileSync(join(cwd, file), 'utf8'), file);
  }
});

test('browser integrations use the preview path and version produced by the build', () => {
  const job = jobs['pr-test-e2e'];
  const step = job.steps.find(({ run }) => run?.startsWith('yarn test:e2e'));
  const env = { ...job.env, ...step.env };
  const needs = { 'pr-build': { outputs: { TONIC_UI_REACT_DOCS_VERSION: 'pr-42' } } };
  const github = { sha: 'merge-sha', event: { number: 42, pull_request: { head: { sha: 'abcdef0123456789' } } } };
  const resolve = (value) => value.replace(/\$\{\{(.+?)\}\}/g, (_, expression) => runInNewContext(expression, { needs, github }));
  assert.equal(resolve(env.CI_COMMIT), 'abcdef0123456789');
  assert.equal(resolve(env.CI_PULL_REQUEST_NUMBER), '42');
  assert.equal(resolve(env.TONIC_UI_REACT_DOCS_VERSION), 'pr-42');
  assert.equal(resolve(env.TONIC_UI_REACT_DOCS_BASE_PATH), '/tonic-ui-previews/pr-42');
});

test('only opening, reopening and pushing start checks, with cancellation scoped to one PR', () => {
  assert.deepEqual(workflow.on.pull_request.types.toSorted(), ['opened', 'reopened', 'synchronize']);
  assert.equal(workflow.concurrency['cancel-in-progress'], true);
  const group = (number, action) => workflow.concurrency.group.replace(/\$\{\{(.+?)\}\}/g, (_, expression) =>
    runInNewContext(expression, { github: { event: { number, action } } }));
  assert.notEqual(group(7, 'synchronize'), group(8, 'synchronize'));
  for (const action of workflow.on.pull_request.types) {
    assert.equal(group(7, action), group(7, 'synchronize'));
  }
});

test('script failure still runs validation; failed browser setup stops E2E', () => {
  const tooling = ['yarn test:scripts', 'yarn validate-ai-tooling'];
  for (const failures of [[tooling[0]], [tooling[1]], tooling]) {
    const result = simulate('pr-check-tooling', failures);
    assert.deepEqual(result.failed, failures);
    assert.ok(result.executed.includes(tooling[1]));
  }
  const setup = 'yarn playwright install --with-deps chromium';
  const browser = simulate('pr-test-e2e', [setup]);
  assert.deepEqual(browser.failed, [setup]);
  assert.ok(!browser.executed.includes('yarn test:e2e'));
  assert.deepEqual(simulate('pr-test-e2e', ['yarn test:e2e']).failed, ['yarn test:e2e']);
});
