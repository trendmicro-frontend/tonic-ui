import assert from 'node:assert/strict';
import test from 'node:test';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderFailureReport, renderResolvedReport } from '../lib/render-ci-report.mjs';
import { publishReport } from '../lib/publish-ci-report.mjs';
import { reportCiFailure } from '../report-ci-failure.mjs';

const marker = '<!-- tonic-ui-ci-build-report -->';
const runUrl = 'https://github.com/acme/repo/actions/runs/123';
const review = {
  versionReviews: [
    { plugin: 'demo', baseVersion: '1.0.0', currentVersion: '1.0.0', files: ['plugins/demo/scripts/tool.mjs'], candidates: { patch: '1.0.1', minor: '1.1.0', major: '2.0.0' }, bumpRequired: true },
    { plugin: 'bumped', baseVersion: '1.0.0', currentVersion: '1.0.1', files: ['plugins/bumped/SKILL.md'], candidates: { patch: '1.0.1', minor: '1.1.0', major: '2.0.0' }, bumpRequired: false },
  ],
  errors: ['Plugin broken: Invalid JSON'],
  violations: ['Plugin demo needs a bump.', 'Plugin broken: Invalid JSON'],
};
const successfulCheckOutcomes = {
  LINT_OUTCOME: 'success',
  SCRIPTS_OUTCOME: 'success',
  AI_OUTCOME: 'success',
  BROWSER_SETUP_OUTCOME: 'success',
  E2E_OUTCOME: 'success',
  COVERAGE_OUTCOME: 'success',
};
const cleanReview = JSON.stringify({ versionReviews: [], errors: [], violations: [] });
const context = { repo: { owner: 'acme', repo: 'repo' }, runId: 123, runNumber: 4, runAttempt: 1, serverUrl: 'https://github.com',
  payload: { pull_request: { number: 7, head: { sha: 'head', repo: { full_name: 'acme/repo' } }, base: { sha: 'base' } } } };

function githubFixture({ comments = [], head = 'head', base = 'base', runs = [{ id: 123, run_number: 4, run_attempt: 1, pull_requests: [{ number: 7 }] }], jobs = [] } = {}) {
  const changes = [];
  const listComments = () => {};
  const listWorkflowRuns = () => {};
  const listJobsForWorkflowRunAttempt = () => {};
  return {
    changes,
    rest: {
      pulls: { get: async () => ({ data: { head: { sha: head }, base: { sha: base } } }) },
      issues: {
        listComments,
        createComment: async ({ body }) => changes.push({ type: 'create', body }),
        updateComment: async ({ comment_id, body }) => changes.push({ type: 'update', comment_id, body }),
      },
      actions: { listWorkflowRuns, listJobsForWorkflowRunAttempt },
    },
    paginate: async (method) => method === listComments ? comments : method === listWorkflowRuns ? runs : jobs,
  };
}

async function withResults(values, fn) {
  const keys = ['BUILD_RESULT', 'PLUGIN_RESULT', 'PREPARE_ARTIFACT_OUTCOME', 'PLUGIN_REVIEW', 'JOB_RESULTS', 'DEPLOY_REQUIRED', 'CHECK_OUTCOMES'];
  const saved = Object.fromEntries(keys.map((key) => [key, process.env[key]]));
  try {
    for (const key of keys) delete process.env[key];
    if (values.BUILD_RESULT === 'success') process.env.CHECK_OUTCOMES = JSON.stringify(successfulCheckOutcomes);
    Object.assign(process.env, values);
    return await fn();
  } finally {
    for (const key of keys) {
      if (saved[key] === undefined) delete process.env[key]; else process.env[key] = saved[key];
    }
  }
}

test('failure report combines failed and skipped steps with required version reviews without leaking logs', () => {
  const body = renderFailureReport({
    steps: [{ label: 'Prepare artifact', outcome: 'failure', logs: 'secret' }, { label: 'Test workspaces', outcome: 'skipped' }],
    review, jobResult: 'failure', pluginResult: 'failure', runUrl,
  });
  assert.match(body, /Prepare artifact \| failure/);
  assert.match(body, /Test workspaces \| skipped/);
  assert.match(body, /\| `demo` \| 1\.0\.0 \| 1\.0\.0 \| 1\.0\.1 \| 1\.1\.0 \| 2\.0\.0 \|/);
  assert.match(body, /plugins\/demo\/scripts\/tool\.mjs/);
  assert.match(body, /Plugin broken: Invalid JSON/);
  assert.doesNotMatch(body, /`bumped`|secret/);
  assert.match(body, /actions\/runs\/123/);
});

test('does not resolve missing or failed results', () => {
  assert.match(renderFailureReport({ steps: [], jobResult: 'failure', pluginResult: 'success', runUrl }), /build \(result: failure\)/i);
  assert.match(renderFailureReport({ steps: [{ label: 'Build', outcome: 'skipped' }], jobResult: 'success', pluginResult: 'success', runUrl }), /Build \| skipped/);
  assert.equal(renderFailureReport({ steps: [{ label: 'Build', outcome: 'success' }], jobResult: 'success', pluginResult: 'success', runUrl }), '');
  assert.match(renderResolvedReport(runUrl), /build.*plugin.*deploy/i);
});

test('updates only the bot-owned marked report across paginated comments', async () => {
  const github = githubFixture({ comments: [
    { id: 1, body: marker, user: { login: 'someone' } },
    ...Array.from({ length: 100 }, (_, id) => ({ id: id + 2, body: 'other', user: { login: 'other' } })),
    { id: 200, body: `${marker}\nold`, user: { login: 'github-actions[bot]' } },
  ] });
  await publishReport({ github, context, body: `${marker}\nnew`, resolved: false });
  assert.deepEqual(github.changes, [{ type: 'update', comment_id: 200, body: `${marker}\nnew` }]);
});

test('updates a legacy bot report and does not create a new resolved report', async () => {
  const github = githubFixture({ comments: [{ id: 2, body: '## CI failure report\nold', user: { login: 'github-actions[bot]' } }] });
  await publishReport({ github, context, body: marker, resolved: true });
  assert.deepEqual(github.changes, [{ type: 'update', comment_id: 2, body: marker }]);
  const clean = githubFixture();
  await publishReport({ github: clean, context, body: marker, resolved: true });
  assert.deepEqual(clean.changes, []);
});

test('does not overwrite a newer head, base, run or attempt', async () => {
  for (const options of [
    { head: 'new-head' }, { base: 'new-base' },
    { runs: [{ id: 124, run_number: 5, pull_requests: [{ number: 7 }] }] },
    { runs: [{ id: 123, run_number: 4, run_attempt: 2, pull_requests: [] }] },
  ]) {
    const github = githubFixture(options);
    await publishReport({ github, context, body: marker, resolved: false });
    assert.deepEqual(github.changes, []);
  }
});

test('uses the matching head only when a newer run has no PR association', async () => {
  for (const [pull_requests, expected] of [
    [[{ number: 8 }], [{ type: 'create', body: marker }]],
    [[], []],
  ]) {
    const github = githubFixture({ runs: [{ id: 124, run_number: 5, head_sha: 'head', pull_requests }] });
    await publishReport({ github, context, body: marker, resolved: false });
    assert.deepEqual(github.changes, expected);
  }
});

test('does not publish reports for fork PRs', async () => {
  const github = githubFixture();
  const fork = { ...context, payload: { pull_request: { ...context.payload.pull_request, head: { sha: 'head', repo: { full_name: 'outside/repo' } } } } };
  await reportCiFailure({ github, context: fork });
  assert.deepEqual(github.changes, []);
});


test('reports tolerated artifact and plugin failures with a failed deployment in one comment', async () => {
  const github = githubFixture({ jobs: [
    { name: 'build', steps: [{ name: 'Prepare artifact', conclusion: 'success' }] },
    { name: 'plugin-review', steps: [{ name: 'Plugin version review', conclusion: 'failure' }] },
    { name: 'deploy', steps: [{ name: 'Deploy previews', conclusion: 'failure' }] },
  ] });
  await withResults({ BUILD_RESULT: 'success', PLUGIN_RESULT: 'failure', PREPARE_ARTIFACT_OUTCOME: 'failure', PLUGIN_REVIEW: JSON.stringify(review), JOB_RESULTS: JSON.stringify({ build: { result: 'success' }, 'plugin-review': { result: 'failure' }, deploy: { result: 'failure' } }), DEPLOY_REQUIRED: 'true' }, async () => {
    assert.equal(await reportCiFailure({ github, context }), true);
  });
  assert.equal(github.changes.length, 1);
  assert.match(github.changes[0].body, /Prepare artifact \| failure/);
  assert.match(github.changes[0].body, /`demo`/);
  assert.match(github.changes[0].body, /Plugin broken: Invalid JSON/);
  assert.match(github.changes[0].body, /deploy: Deploy previews/);
});

test('does not treat the deliberate Dependabot deployment skip as a failure', async () => {
  const github = githubFixture({ jobs: [
    { name: 'build', steps: [{ name: 'Prepare artifact', conclusion: 'success' }] },
    { name: 'plugin-review', steps: [{ name: 'Plugin version review', conclusion: 'success' }] },
  ] });
  await withResults({ BUILD_RESULT: 'success', PLUGIN_RESULT: 'success', PREPARE_ARTIFACT_OUTCOME: 'success', PLUGIN_REVIEW: cleanReview, JOB_RESULTS: JSON.stringify({ deploy: { result: 'skipped' } }), DEPLOY_REQUIRED: 'false' }, async () => {
    assert.equal(await reportCiFailure({ github, context }), false);
  });
  assert.deepEqual(github.changes, []);
});

test('cannot resolve a report when a successful build did not record artifact preparation', async () => {
  const github = githubFixture({ jobs: [
    { name: 'build', steps: [{ name: 'Prepare artifact', conclusion: 'success' }] },
    { name: 'plugin-review', steps: [{ name: 'Plugin version review', conclusion: 'success' }] },
  ] });
  await withResults({ BUILD_RESULT: 'success', PLUGIN_RESULT: 'success', PLUGIN_REVIEW: cleanReview, JOB_RESULTS: '{}', DEPLOY_REQUIRED: 'true' }, async () => {
    assert.equal(await reportCiFailure({ github, context }), true);
  });
  assert.match(github.changes[0].body, /Artifact preparation outcome \| unknown/);
});

test('publishes other failure details when review data is malformed', async () => {
  const github = githubFixture({ jobs: [
    { name: 'build', steps: [{ name: 'Test scripts', conclusion: 'failure' }] },
    { name: 'plugin-review', steps: [{ name: 'Plugin version review', conclusion: 'failure' }] },
  ] });
  await withResults({ BUILD_RESULT: 'failure', PLUGIN_RESULT: 'failure', PLUGIN_REVIEW: JSON.stringify({ versionReviews: [{}], errors: [], violations: [] }), JOB_RESULTS: '{}', DEPLOY_REQUIRED: 'true' }, async () => {
    assert.equal(await reportCiFailure({ github, context }), true);
  });
  assert.match(github.changes[0].body, /Test scripts \| failure/);
  assert.match(github.changes[0].body, /review output could not be read/);
});

test('writer emits a single plaintext JSON review output', () => {
  const directory = mkdtempSync(join(tmpdir(), 'plugin-review-'));
  const output = join(directory, 'output');
  try {
    const writer = fileURLToPath(new URL('../render-ci-failure-report.mjs', import.meta.url));
    const result = spawnSync(process.execPath, [writer], {
      env: { ...process.env, GITHUB_OUTPUT: output, PLUGIN_BASE_REF: 'nonexistent-plugin-review-test-ref' },
      encoding: 'utf8',
    });
    assert.equal(result.error, undefined);
    const lines = readFileSync(output, 'utf8').split('\n');
    assert.equal(lines.length, 2);
    assert.equal(lines[1], '');
    assert.ok(lines[0].startsWith('review='));
    const payload = JSON.parse(lines[0].slice('review='.length));
    assert.deepEqual(Object.keys(payload).sort(), ['errors', 'versionReviews', 'violations']);
    assert.ok(Array.isArray(payload.versionReviews));
    assert.ok(Array.isArray(payload.errors));
    assert.ok(Array.isArray(payload.violations));
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});

test('accepts plaintext review output for new plugins', async () => {
  const github = githubFixture({ jobs: [
    { name: 'build', steps: [{ name: 'Prepare artifact', conclusion: 'success' }] },
    { name: 'plugin-review', steps: [{ name: 'Plugin version review', conclusion: 'success' }] },
  ] });
  const newPlugin = { plugin: 'new', baseVersion: null, currentVersion: '1.0.0', files: ['plugins/new/SKILL.md'], candidates: null, bumpRequired: false };
  await withResults({ BUILD_RESULT: 'success', PLUGIN_RESULT: 'success', PREPARE_ARTIFACT_OUTCOME: 'success',
    PLUGIN_REVIEW: JSON.stringify({ versionReviews: [newPlugin], errors: [], violations: [] }), JOB_RESULTS: '{}', DEPLOY_REQUIRED: 'false' }, async () => {
    assert.equal(await reportCiFailure({ github, context }), false);
  });
  assert.deepEqual(github.changes, []);
});

test('retains build failures when plaintext review output is missing or invalid', async () => {
  const entry = { plugin: 'demo', baseVersion: '1.0.0', currentVersion: '1.0.0', files: ['file'], candidates: { patch: '1.0.1', minor: '1.1.0', major: '2.0.0' }, bumpRequired: true };
  const cases = [
    [undefined, /review output was unavailable/],
    ['{', /review output could not be read/],
    [JSON.stringify({ versionReviews: [{ ...entry, candidates: { ...entry.candidates, patch: 1 } }], errors: [], violations: [] }), /review output could not be read/],
    [JSON.stringify({ versionReviews: [{ ...entry, files: [1] }], errors: [], violations: [] }), /review output could not be read/],
    [JSON.stringify({ versionReviews: [{ ...entry, baseVersion: null, candidates: null }], errors: [], violations: [] }), /review output could not be read/],
  ];
  for (const [output, message] of cases) {
    const github = githubFixture({ jobs: [{ name: 'build', steps: [{ name: 'Test scripts', conclusion: 'failure' }] }] });
    const values = { BUILD_RESULT: 'failure', PLUGIN_RESULT: 'failure', JOB_RESULTS: '{}', DEPLOY_REQUIRED: 'false' };
    if (output !== undefined) values.PLUGIN_REVIEW = output;
    await withResults(values, async () => {
      assert.equal(await reportCiFailure({ github, context }), true);
    });
    assert.match(github.changes[0].body, /Test scripts \| failure/);
    assert.match(github.changes[0].body, message);
  }
});

test('does not let plugin paths or step names alter report markup or mention users', () => {
  const hostile = { versionReviews: [{ plugin: 'demo|@team', baseVersion: '1.0.0', currentVersion: '1.0.0', files: ['plugins/demo/<tag>|@team', 'plugins/demo/<TAG>|@team'], candidates: { patch: '1.0.1', minor: '1.1.0', major: '2.0.0' }, bumpRequired: true }], errors: [], violations: ['missing bump'] };
  const body = renderFailureReport({ steps: [{ label: 'Test | @team\n<script><ScRiPt>', outcome: 'failure' }], review: hostile, jobResult: 'failure', pluginResult: 'failure', runUrl });
  assert.doesNotMatch(body, /@team|<script>|<tag>/i);
  for (const escaped of ['&lt;script&gt;', '&lt;ScRiPt&gt;', '&lt;tag&gt;', '&lt;TAG&gt;', '&#64;team', '&#124;']) {
    assert.ok(body.includes(escaped), `missing escaped ${escaped}`);
  }
});

test('combines current failed-job rerun with successful jobs from the prior attempt', async () => {
  const github = githubFixture();
  const paginate = github.paginate;
  github.paginate = async (method, options) => method === github.rest.actions.listJobsForWorkflowRunAttempt
    ? options.attempt_number === 2
      ? [{ name: 'deploy', steps: [{ name: 'Deploy previews', conclusion: 'success' }] }]
      : [{ name: 'build', steps: [{ name: 'Prepare artifact', conclusion: 'success' }] }, { name: 'plugin-review', steps: [{ name: 'Plugin version review', conclusion: 'success' }] }]
    : paginate(method, options);
  await withResults({ BUILD_RESULT: 'success', PLUGIN_RESULT: 'success', PREPARE_ARTIFACT_OUTCOME: 'success', PLUGIN_REVIEW: cleanReview, JOB_RESULTS: JSON.stringify({ deploy: { result: 'success' } }), DEPLOY_REQUIRED: 'true' }, async () => {
    assert.equal(await reportCiFailure({ github, context: { ...context, runAttempt: 2 } }), false);
  });
  assert.deepEqual(github.changes, []);
});

test('reports an earlier failed changeset step during a partial rerun', async () => {
  const github = githubFixture();
  const paginate = github.paginate;
  github.paginate = async (method, options) => method === github.rest.actions.listJobsForWorkflowRunAttempt
    ? options.attempt_number === 2
      ? [{ name: 'build', steps: [{ name: 'Prepare artifact', conclusion: 'success' }] }, { name: 'plugin-review', steps: [{ name: 'Plugin version review', conclusion: 'success' }] }, { name: 'deploy', steps: [{ name: 'Deploy previews', conclusion: 'success' }] }]
      : [{ name: 'changeset', steps: [{ name: 'Update changeset comment', conclusion: 'failure' }] }]
    : paginate(method, options);
  await withResults({ BUILD_RESULT: 'success', PLUGIN_RESULT: 'success', PREPARE_ARTIFACT_OUTCOME: 'success', PLUGIN_REVIEW: cleanReview, JOB_RESULTS: JSON.stringify({ changeset: { result: 'failure' } }), DEPLOY_REQUIRED: 'true' }, async () => {
    assert.equal(await reportCiFailure({ github, context: { ...context, runAttempt: 2 } }), true);
  });
  assert.match(github.changes[0].body, /changeset: Update changeset comment \| failure/);
});

test('fails CI for an artifact preparation error even when other jobs succeed', async () => {
  const github = githubFixture({ jobs: [
    { name: 'build', steps: [{ name: 'Prepare artifact', conclusion: 'success' }] },
    { name: 'plugin-review', steps: [{ name: 'Plugin version review', conclusion: 'success' }] },
    { name: 'deploy', steps: [{ name: 'Deploy previews', conclusion: 'success' }] },
  ] });
  await withResults({ BUILD_RESULT: 'success', PLUGIN_RESULT: 'success', PREPARE_ARTIFACT_OUTCOME: 'failure', PLUGIN_REVIEW: cleanReview, JOB_RESULTS: JSON.stringify({ deploy: { result: 'success' } }), DEPLOY_REQUIRED: 'true' }, async () => {
    assert.equal(await reportCiFailure({ github, context }), true);
  });
  assert.match(github.changes[0].body, /Prepare artifact \| failure/);
});

test('fails CI on deploy error even when build and plugin review pass', async () => {
  const github = githubFixture({ jobs: [
    { name: 'build', steps: [{ name: 'Prepare artifact', conclusion: 'success' }] },
    { name: 'plugin-review', steps: [{ name: 'Plugin version review', conclusion: 'success' }] },
    { name: 'deploy', steps: [{ name: 'Deploy previews', conclusion: 'failure' }] },
  ] });
  await withResults({ BUILD_RESULT: 'success', PLUGIN_RESULT: 'success', PREPARE_ARTIFACT_OUTCOME: 'success', PLUGIN_REVIEW: cleanReview, JOB_RESULTS: JSON.stringify({ deploy: { result: 'failure' } }), DEPLOY_REQUIRED: 'true' }, async () => {
    assert.equal(await reportCiFailure({ github, context }), true);
  });
  assert.match(github.changes[0].body, /deploy: Deploy previews \| failure/);
});

test('fails CI for an unbumped plugin after successful build and deployment', async () => {
  const github = githubFixture({ jobs: [
    { name: 'build', steps: [{ name: 'Prepare artifact', conclusion: 'success' }] },
    { name: 'plugin-review', steps: [{ name: 'Plugin version review', conclusion: 'failure' }] },
    { name: 'deploy', steps: [{ name: 'Deploy previews', conclusion: 'success' }] },
  ] });
  await withResults({ BUILD_RESULT: 'success', PLUGIN_RESULT: 'failure', PREPARE_ARTIFACT_OUTCOME: 'success', PLUGIN_REVIEW: JSON.stringify(review), JOB_RESULTS: JSON.stringify({ deploy: { result: 'success' } }), DEPLOY_REQUIRED: 'true' }, async () => {
    assert.equal(await reportCiFailure({ github, context }), true);
  });
  assert.match(github.changes[0].body, /`demo`/);
  assert.match(github.changes[0].body, /Plugin review: Plugin version review \| failure/);
});

test('reports raw check failures in place of tolerated API conclusions and resolves the existing comment', async () => {
  const cases = [
    ['LINT_OUTCOME', 'Lint'],
    ['SCRIPTS_OUTCOME', 'Test scripts'],
    ['AI_OUTCOME', 'Validate AI tooling'],
    ['BROWSER_SETUP_OUTCOME', 'Install browser dependencies'],
    ['E2E_OUTCOME', 'Test browser integrations'],
    ['COVERAGE_OUTCOME', 'Upload coverage to Codecov'],
  ];
  const jobs = [
    { name: 'build', steps: [{ name: 'Prepare artifact', conclusion: 'success' }, ...cases.map(([, name]) => ({ name, conclusion: 'success' }))] },
    { name: 'plugin-review', steps: [{ name: 'Plugin version review', conclusion: 'success' }] },
    { name: 'deploy', steps: [{ name: 'Deploy previews', conclusion: 'success' }] },
  ];
  const results = { BUILD_RESULT: 'success', PLUGIN_RESULT: 'success', PREPARE_ARTIFACT_OUTCOME: 'success',
    PLUGIN_REVIEW: cleanReview, JOB_RESULTS: JSON.stringify({ 'ci-checks': { result: 'failure' }, deploy: { result: 'success' } }), DEPLOY_REQUIRED: 'true' };
  for (const [key, label] of cases) {
    const github = githubFixture({ jobs, comments: [{ id: 42, body: marker, user: { login: 'github-actions[bot]' } }] });
    await withResults({ ...results, CHECK_OUTCOMES: JSON.stringify({ ...successfulCheckOutcomes, [key]: 'failure' }) }, async () => {
      assert.equal(await reportCiFailure({ github, context }), true);
    });
    assert.equal(github.changes.length, 1);
    assert.equal(github.changes[0].type, 'update');
    assert.equal(github.changes[0].comment_id, 42);
    assert.equal(github.changes[0].body.split(`${label} | failure`).length - 1, 1);
  }
  const github = githubFixture({ jobs, comments: [{ id: 42, body: `${marker}\nprevious failure`, user: { login: 'github-actions[bot]' } }] });
  await withResults({ ...results, JOB_RESULTS: JSON.stringify({ 'ci-checks': { result: 'success' }, deploy: { result: 'success' } }) }, async () => {
    assert.equal(await reportCiFailure({ github, context }), false);
  });
  assert.equal(github.changes.length, 1);
  assert.equal(github.changes[0].type, 'update');
  assert.equal(github.changes[0].comment_id, 42);
  assert.match(github.changes[0].body, /passed/i);
});

test('reports incomplete raw outcomes even when their API steps are absent', async () => {
  const github = githubFixture({ jobs: [
    { name: 'build', steps: [{ name: 'Prepare artifact', conclusion: 'success' }] },
    { name: 'plugin-review', steps: [{ name: 'Plugin version review', conclusion: 'success' }] },
    { name: 'deploy', steps: [{ name: 'Deploy previews', conclusion: 'success' }] },
  ] });
  await withResults({ BUILD_RESULT: 'success', PLUGIN_RESULT: 'success', PREPARE_ARTIFACT_OUTCOME: 'success',
    PLUGIN_REVIEW: cleanReview, JOB_RESULTS: JSON.stringify({ deploy: { result: 'success' } }), DEPLOY_REQUIRED: 'true',
    CHECK_OUTCOMES: JSON.stringify({ ...successfulCheckOutcomes, LINT_OUTCOME: '', SCRIPTS_OUTCOME: 'cancelled', AI_OUTCOME: 'skipped',
      BROWSER_SETUP_OUTCOME: 'failure', E2E_OUTCOME: 'skipped' }) }, async () => {
    assert.equal(await reportCiFailure({ github, context }), true);
  });
  assert.match(github.changes[0].body, /Lint \| unknown/);
  assert.match(github.changes[0].body, /Test scripts \| cancelled/);
  assert.match(github.changes[0].body, /Validate AI tooling \| skipped/);
  assert.match(github.changes[0].body, /Install browser dependencies \| failure/);
  assert.match(github.changes[0].body, /Test browser integrations \| skipped/);
});

test('failed builds retain reported outcomes without inventing failures for absent checks', async () => {
  const jobs = [
    { name: 'build', steps: [{ name: 'Build', conclusion: 'failure' }, { name: 'Lint', conclusion: 'success' }, { name: 'Upload artifact', conclusion: 'skipped' }] },
    { name: 'plugin-review', steps: [{ name: 'Plugin version review', conclusion: 'success' }] },
  ];
  const results = { BUILD_RESULT: 'failure', PLUGIN_RESULT: 'success', PLUGIN_REVIEW: cleanReview, DEPLOY_REQUIRED: 'true',
    JOB_RESULTS: JSON.stringify({ 'ci-checks': { result: 'skipped' } }) };
  const github = githubFixture({ jobs });
  await withResults({ ...results, CHECK_OUTCOMES: JSON.stringify({ LINT_OUTCOME: 'failure', SCRIPTS_OUTCOME: '', AI_OUTCOME: 'skipped',
    BROWSER_SETUP_OUTCOME: '', E2E_OUTCOME: '', COVERAGE_OUTCOME: '' }) }, async () => {
    assert.equal(await reportCiFailure({ github, context }), true);
  });
  const body = github.changes[0].body;
  assert.match(body, /Build \| failure/);
  assert.match(body, /Lint \| failure/);
  assert.match(body, /Validate AI tooling \| skipped/);
  assert.match(body, /Upload artifact \| skipped/);
  assert.doesNotMatch(body, /Test scripts|Upload coverage|unknown|ci-checks/);

  const missing = githubFixture({ jobs });
  await withResults(results, async () => assert.equal(await reportCiFailure({ github: missing, context }), true));
  assert.doesNotMatch(missing.changes[0].body, /Validate AI tooling|Test scripts|Upload coverage|unknown|ci-checks/);
});

test('combines plugin version review and raw lint failures in one existing report', async () => {
  const github = githubFixture({ comments: [{ id: 42, body: marker, user: { login: 'github-actions[bot]' } }], jobs: [
    { name: 'build', steps: [{ name: 'Lint', conclusion: 'success' }, { name: 'Prepare artifact', conclusion: 'success' }] },
    { name: 'plugin-review', steps: [{ name: 'Plugin version review', conclusion: 'failure' }] },
    { name: 'deploy', steps: [{ name: 'Deploy previews', conclusion: 'success' }] },
  ] });
  await withResults({ BUILD_RESULT: 'success', PLUGIN_RESULT: 'failure', PREPARE_ARTIFACT_OUTCOME: 'success',
    PLUGIN_REVIEW: JSON.stringify(review), DEPLOY_REQUIRED: 'true',
    JOB_RESULTS: JSON.stringify({ deploy: { result: 'success' }, 'ci-checks': { result: 'failure' } }),
    CHECK_OUTCOMES: JSON.stringify({ ...successfulCheckOutcomes, LINT_OUTCOME: 'failure' }) }, async () => {
    assert.equal(await reportCiFailure({ github, context }), true);
  });
  assert.equal(github.changes.length, 1);
  assert.equal(github.changes[0].type, 'update');
  assert.match(github.changes[0].body, /Lint \| failure/);
  assert.match(github.changes[0].body, /`demo`/);
  assert.match(github.changes[0].body, /plugins\/demo\/scripts\/tool\.mjs/);
});

test('preserves current deploy failure with earlier-attempt build and plugin results', async () => {
  const github = githubFixture();
  const paginate = github.paginate;
  github.paginate = async (method, options) => method === github.rest.actions.listJobsForWorkflowRunAttempt
    ? options.attempt_number === 2
      ? [{ name: 'deploy', steps: [{ name: 'Deploy previews', conclusion: 'failure' }] }]
      : [{ name: 'build', steps: [{ name: 'Lint', conclusion: 'success' }, { name: 'Prepare artifact', conclusion: 'success' }] }, { name: 'plugin-review', steps: [{ name: 'Plugin version review', conclusion: 'success' }] }]
    : paginate(method, options);
  await withResults({ BUILD_RESULT: 'success', PLUGIN_RESULT: 'success', PREPARE_ARTIFACT_OUTCOME: 'success',
    PLUGIN_REVIEW: cleanReview, JOB_RESULTS: JSON.stringify({ deploy: { result: 'failure' } }), DEPLOY_REQUIRED: 'true',
    CHECK_OUTCOMES: JSON.stringify({ ...successfulCheckOutcomes, LINT_OUTCOME: 'failure' }) }, async () => {
    assert.equal(await reportCiFailure({ github, context: { ...context, runAttempt: 2 } }), true);
  });
  assert.match(github.changes[0].body, /Lint \| failure/);
  assert.match(github.changes[0].body, /deploy: Deploy previews \| failure/);
});

test('does not publish raw check failures for stale head, base, run or attempt', async () => {
  const jobs = [
    { name: 'build', steps: [{ name: 'Lint', conclusion: 'success' }, { name: 'Prepare artifact', conclusion: 'success' }] },
    { name: 'plugin-review', steps: [{ name: 'Plugin version review', conclusion: 'success' }] },
    { name: 'deploy', steps: [{ name: 'Deploy previews', conclusion: 'success' }] },
  ];
  for (const options of [
    { head: 'new-head' }, { base: 'new-base' },
    { runs: [{ id: 124, run_number: 5, pull_requests: [{ number: 7 }] }] },
    { runs: [{ id: 123, run_number: 4, run_attempt: 2, pull_requests: [] }] },
  ]) {
    const github = githubFixture({ jobs, ...options });
    await withResults({ BUILD_RESULT: 'success', PLUGIN_RESULT: 'success', PREPARE_ARTIFACT_OUTCOME: 'success',
      PLUGIN_REVIEW: cleanReview, JOB_RESULTS: JSON.stringify({ deploy: { result: 'success' } }), DEPLOY_REQUIRED: 'true',
      CHECK_OUTCOMES: JSON.stringify({ ...successfulCheckOutcomes, LINT_OUTCOME: 'failure' }) }, async () => {
      assert.equal(await reportCiFailure({ github, context }), true);
    });
    assert.deepEqual(github.changes, []);
  }
});

test('reports lint failure without treating the Dependabot deploy skip as a failure', async () => {
  const github = githubFixture({ jobs: [
    { name: 'build', steps: [{ name: 'Lint', conclusion: 'success' }, { name: 'Prepare artifact', conclusion: 'success' }] },
    { name: 'plugin-review', steps: [{ name: 'Plugin version review', conclusion: 'success' }] },
  ] });
  await withResults({ BUILD_RESULT: 'success', PLUGIN_RESULT: 'success', PREPARE_ARTIFACT_OUTCOME: 'success',
    PLUGIN_REVIEW: cleanReview, DEPLOY_REQUIRED: 'false',
    JOB_RESULTS: JSON.stringify({ 'ci-checks': { result: 'failure' }, deploy: { result: 'skipped' } }),
    CHECK_OUTCOMES: JSON.stringify({ ...successfulCheckOutcomes, LINT_OUTCOME: 'failure' }) }, async () => {
    assert.equal(await reportCiFailure({ github, context }), true);
  });
  assert.equal(github.changes.length, 1);
  assert.match(github.changes[0].body, /Lint \| failure/);
  assert.doesNotMatch(github.changes[0].body, /deploy job \| skipped/);
});
