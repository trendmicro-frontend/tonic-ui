import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import { parse } from 'yaml';
import { getJobFailures } from '../check-outcomes.mjs';

const { jobs } = parse(readFileSync(new URL('../../../.github/workflows/ci-pr.yml', import.meta.url), 'utf8'));
const required = ['pr-build', 'workspaces', 'tooling', 'e2e', 'lint', 'coverage'];

// These workflow predicates use the common JS/Actions subset of boolean expressions.
function runs(name, results, { fork = false, actor = 'contributor', cancelled = false } = {}) {
  const job = jobs[name];
  const success = () => [].concat(job.needs ?? []).every((key) => results[key] === 'success');
  const github = { actor, repository: 'owner/repo', event: { pull_request: { head: { repo: { full_name: fork ? 'fork/repo' : 'owner/repo' } } } } };
  if (!job.if) return success();
  return runInNewContext(job.if.replace(/^\$\{\{|\}\}$/g, ''), { github, success, always: () => true, cancelled: () => cancelled });
}

test('preview needs build and workspace success, not other checks; Dependabot never deploys', () => {
  const passed = { 'pr-build': 'success', workspaces: 'success' };
  assert.equal(runs('deploy', passed), true);
  assert.equal(runs('deploy', passed, { actor: 'dependabot[bot]' }), false);
  for (const name of Object.keys(passed)) {
    for (const result of ['failure', 'cancelled', 'skipped', undefined]) {
      assert.equal(runs('deploy', { ...passed, [name]: result }), false);
    }
  }
});

test('required jobs run on forks and same-repo PRs; reporting excludes forks and workflow cancellation', () => {
  for (const fork of [false, true]) {
    for (const name of required) assert.equal(runs(name, {}, { fork }), true, name);
    assert.equal(runs('ci-report', { workspaces: 'failure' }, { fork }), !fork);
  }
  assert.equal(runs('ci-report', {}, { cancelled: true }), false);
});

test('dependent jobs reject unsuccessful or missing prerequisites before using artifacts', () => {
  for (const name of ['workspaces', 'tooling', 'e2e', 'coverage']) {
    const guard = jobs[name].steps[0].run;
    const run = (result, transfer) => spawnSync('bash', ['-ec', guard
      .replaceAll(/\$\{\{ needs(?:\.workspaces|\['pr-build'\])\.result \}\}/g, result)
      .replaceAll('${{ needs.workspaces.outputs.coverage }}', transfer)]).status;
    assert.equal(run('success', 'success'), 0);
    for (const outcome of ['failure', 'cancelled', 'skipped', '']) {
      assert.notEqual(run(outcome, 'success'), 0, name);
      if (name === 'coverage') assert.notEqual(run('success', outcome), 0);
    }
  }
});

test('script failure still runs validation; failed browser setup stops E2E', () => {
  function simulate(name, failures) {
    const steps = {};
    const failed = [];
    const executed = [];
    for (const step of jobs[name].steps) {
      const enabled = step.if
        ? runInNewContext(step.if.replace(/^\$\{\{|\}\}$/g, ''), { steps, cancelled: () => false })
        : !failed.length;
      if (enabled) executed.push(step.run);
      const outcome = !enabled ? 'skipped' : failures.includes(step.run) ? 'failure' : 'success';
      if (step.id) steps[step.id] = { outcome };
      if (outcome === 'failure' && !step['continue-on-error']) failed.push(step.run);
    }
    return { executed, failed };
  }
  const tooling = ['yarn test:scripts', 'yarn validate-ai-tooling'];
  for (const failures of [[tooling[0]], [tooling[1]], tooling]) {
    const result = simulate('tooling', failures);
    assert.deepEqual(result.failed, failures);
    assert.ok(result.executed.includes(tooling[1]));
  }
  const setup = 'yarn playwright install --with-deps chromium';
  const browser = simulate('e2e', [setup]);
  assert.deepEqual(browser.failed, [setup]);
  assert.ok(!browser.executed.includes('yarn test:e2e'));
  assert.deepEqual(simulate('e2e', ['yarn test:e2e']).failed, ['yarn test:e2e']);
});

test('reports missing, skipped and cancelled jobs except deliberate deployment skips', () => {
  const results = Object.fromEntries(jobs['ci-report'].needs.map((name) => [name, { result: 'success' }]));
  assert.deepEqual(getJobFailures(results, true), []);
  for (const name of ['workspaces', 'tooling', 'e2e', 'lint', 'coverage', 'changeset', 'deploy']) {
    for (const result of ['failure', 'cancelled', 'skipped', undefined]) {
      const actual = { ...results, [name]: { result } };
      const expected = [{ name, outcome: result ?? 'unknown' }];
      assert.deepEqual(getJobFailures(actual, true), expected);
      assert.deepEqual(getJobFailures(actual, false), name === 'deploy' && result === 'skipped' ? [] : expected);
    }
  }
});
