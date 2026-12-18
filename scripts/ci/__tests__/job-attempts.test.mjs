import assert from 'node:assert/strict';
import test from 'node:test';
import { collectJobs, getLogArtifact } from '../lib/job-attempts.mjs';

test('a partial rerun keeps the original failure but never substitutes stale steps for a missing rerun', async () => {
  const attempts = {
    1: [
      { name: 'lint', steps: [{ name: 'Lint', conclusion: 'failure' }] },
      { name: 'e2e', steps: [{ name: 'Install browser dependencies', conclusion: 'failure' }] },
    ],
    2: [{ name: 'tooling', steps: [{ name: 'Test scripts', conclusion: 'success' }] }],
  };
  const github = {
    rest: { actions: { listJobsForWorkflowRunAttempt: ({ attempt_number }) => attempts[attempt_number] } },
    paginate: (request, params) => request(params),
  };
  const url = 'https://github.com/owner/repo/actions/runs/7/artifacts/42';
  const needs = {
    lint: { result: 'failure', outputs: { LOG_ATTEMPT: '1', LOG_URL: url } },
    e2e: { result: 'cancelled', outputs: { LOG_ATTEMPT: '2' } },
    tooling: { result: 'success', outputs: { LOG_ATTEMPT: '2' } },
  };
  const jobs = await collectJobs(github, { repo: { owner: 'owner', repo: 'repo' }, runId: 7, runAttempt: 2 }, needs);
  assert.equal(jobs.get('lint').steps[0].conclusion, 'failure');
  assert.equal(jobs.has('e2e'), false);
  assert.deepEqual(getLogArtifact('lint', needs.lint.outputs), { name: 'ci-logs-lint-1', url });
  assert.equal(getLogArtifact('e2e', needs.e2e.outputs), undefined);
});
