import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';
import { reportCiFailure } from '../report-ci-failure.mjs';

const marker = '<!-- tonic-ui-ci-build-report -->';
const deployStep = 'Deploy to tonic-ui-previews';
const context = {
  repo: { owner: 'acme', repo: 'repo' },
  payload: { pull_request: {
    number: 7, head: { sha: 'head', ref: 'feature', repo: { full_name: 'acme/repo' } }, base: { sha: 'base' },
  } },
  runId: 123, runNumber: 4, runAttempt: 1, serverUrl: 'https://github.com',
};
const runUrl = 'https://github.com/acme/repo/actions/runs/123';
const cleanReview = { versionReviews: [], errors: [], violations: [] };
const plugin = {
  plugin: 'demo', baseVersion: '1.0.0', currentVersion: '1.0.0', files: ['plugins/demo/skills/demo/SKILL.md'],
  candidates: { patch: '1.0.1', minor: '1.1.0', major: '2.0.0' }, bumpRequired: true,
};
const review = {
  versionReviews: [plugin, { ...plugin, plugin: 'bumped', currentVersion: '1.0.1', bumpRequired: false }],
  errors: ['Plugin broken: Invalid JSON'],
  violations: ['Plugin demo needs a bump.', 'Plugin broken: Invalid JSON'],
};
const tooling = { SCRIPTS_OUTCOME: 'success', AI_OUTCOME: 'success' };
const browser = { BROWSER_SETUP_OUTCOME: 'success', E2E_OUTCOME: 'success' };
const bot = { login: 'github-actions[bot]' };

function job(name, steps) {
  return { name, steps: Object.entries(steps).map(([name, conclusion]) => ({ name, conclusion })) };
}

const successJobs = [
  job('pr-changeset', { 'Update changeset comment': 'success' }),
  job('pr-build', { Build: 'success', 'Prepare artifact': 'success' }),
  job('pr-workspaces', { 'Test workspaces': 'success' }),
  job('pr-lint', { Lint: 'success' }),
  job('pr-tooling', { 'Test scripts': 'success', 'Validate AI tooling': 'success' }),
  job('pr-e2e', { 'Install browser dependencies': 'success', 'Test browser integrations': 'success' }),
  job('pr-coverage', { 'Upload coverage to Codecov': 'success' }),
  job('pr-plugin-review', { 'Plugin version review': 'success' }),
  job('pr-deploy', { [deployStep]: 'success' }),
];

function jobsWith(...replacements) {
  return successJobs.map((original) => replacements.find(({ name }) => name === original.name) ?? original);
}

function fixture({ comments = [], runs = [], jobs = successJobs, attempts = {}, pull = {}, afterList = {} } = {}) {
  const current = { state: 'open', ...context.payload.pull_request, ...pull };
  const github = {
    rest: {
      pulls: { get: async () => ({ data: current }) },
      actions: {
        listWorkflowRuns: async () => runs,
        listJobsForWorkflowRunAttempt: async ({ attempt_number }) => attempts[attempt_number] ?? jobs,
      },
      issues: {
        listComments: async () => {
          Object.assign(current, afterList);
          return comments;
        },
        createComment: async ({ body }) => comments.push({ id: comments.length + 1, user: bot, body }),
        updateComment: async ({ comment_id, body }) => {
          comments.find((comment) => comment.id === comment_id).body = body;
        },
      },
    },
    paginate: (method, options) => method(options),
  };

  function report({ results = {}, outputs = {}, env = {}, attempt = 1 } = {}) {
    const defaults = { 'pr-build': { PREPARE_ARTIFACT_OUTCOME: 'success' }, 'pr-tooling': tooling, 'pr-e2e': browser };
    const needs = {};
    for (const { name } of successJobs) {
      const result = Object.hasOwn(results, name) ? results[name] : 'success';
      if (result !== undefined) needs[name] = { result, outputs: outputs[name] ?? defaults[name] };
    }
    return reportCiFailure({
      github, context: { ...context, runAttempt: attempt },
      env: { JOB_RESULTS: JSON.stringify(needs), PLUGIN_REVIEW: JSON.stringify(cleanReview), ...env },
    });
  }
  return { github, report, comments };
}

test('matches reusable workflow jobs to their step results', async () => {
  const jobs = successJobs.map(job => ({ ...job, name: `Checks / ${job.name}` }));
  const { report, comments } = fixture({ jobs });
  assert.equal(await report(), 'unchanged');
  assert.deepEqual(comments, []);
});

test('ignores fork PRs before reading job results or contacting GitHub', async () => {
  const payload = { pull_request: { head: { repo: { full_name: 'outsider/repo' } } } };
  assert.equal(await reportCiFailure({ context: { ...context, payload }, env: {} }), 'skipped');
});

test('does not create a success comment and updates only the exact bot marker, even on later pages', async () => {
  const { report, comments } = fixture();
  assert.equal(await report(), 'unchanged');
  assert.deepEqual(comments, []);
  comments.push(
    { id: 1, user: { login: 'someone' }, body: marker },
    { id: 2, user: bot, body: `example: ${marker}` },
    ...Array.from({ length: 100 }, (_, index) => ({ id: 3 + index, body: 'other', user: bot })),
    { id: 200, user: bot, body: `${marker}\nold` },
  );
  assert.equal(await report({ results: { 'pr-lint': 'failure', 'pr-plugin-review': 'failure' },
    env: { PLUGIN_REVIEW: JSON.stringify(review) } }), 'updated');
  assert.equal(comments.length, 103);
  assert.equal(comments[0].body, marker);
  assert.equal(comments[1].body, `example: ${marker}`);
  const updated = comments.at(-1);
  assert.equal(updated.id, 200);
  assert.match(updated.body, /\*\*pr-lint\*\*: failure/);
  assert.match(updated.body, /plugins\/demo\/skills\/demo\/SKILL\.md/);
  assert.doesNotMatch(updated.body, /\*\*pr-deploy\*\*/);
  assert.equal(await report(), 'updated');
  assert.match(updated.body, /^## CI report$/m);
  assert.match(updated.body, /All CI jobs passed: pr-changeset, pr-build, pr-workspaces, pr-lint, pr-tooling, pr-e2e, pr-coverage, pr-plugin-review, pr-deploy/);
  assert.doesNotMatch(updated.body, /all CI checks|Plugin version review|\*\*pr-lint\*\*/);
});

test('ignores closed PRs and changed heads or bases, including changes just before publishing', async () => {
  for (const change of [{ state: 'closed' }, { head: { sha: 'new' } }, { base: { sha: 'new' } }]) {
    for (const options of [{ pull: change }, { afterList: change }]) {
      const { report, comments } = fixture({ ...options, comments: [{ id: 9, user: bot, body: marker }] });
      assert.equal(await report({ results: { 'pr-lint': 'failure' } }), 'stale');
      assert.deepEqual(comments, [{ id: 9, user: bot, body: marker }]);
    }
  }
});

test('ignores superseded runs and attempts, preferring PR association over head matching', async () => {
  const newer = { id: 124, run_number: 5, head_sha: 'head', head_branch: 'feature', pull_requests: [] };
  for (const [run, status] of [
    [{ id: 123, run_number: 4, run_attempt: 2, pull_requests: [] }, 'stale'],
    [{ ...newer, pull_requests: [{ number: 7 }] }, 'stale'],
    [{ ...newer, display_title: 'ci-pr (metadata only)', pull_requests: [{ number: 7 }] }, 'created'],
    [newer, 'stale'],
    [{ ...newer, display_title: 'ci-pr (metadata only)', pull_requests: [{ number: 7 }] }, 'created'],
    [{ ...newer, pull_requests: [{ number: 8 }] }, 'created'],
    [{ ...newer, head_branch: 'different' }, 'created'],
    [{ ...newer, head_sha: 'different' }, 'created'],
  ]) {
    const { report, comments } = fixture({ runs: [run] });
    assert.equal(await report({ results: { 'pr-build': 'failure' } }), status);
    assert.equal(comments.length, status === 'created' ? 1 : 0);
  }
});

test('includes artifact, lint, plugin and deployment failures together without repeating bump errors', async () => {
  const { report, comments } = fixture({ jobs: jobsWith(
    job('pr-build', { Build: 'success', 'Prepare artifact': 'failure' }),
    job('pr-lint', { Lint: 'failure' }),
    job('pr-plugin-review', { 'Plugin version review': 'failure' }),
    job('pr-deploy', { [deployStep]: 'failure' }),
  ) });
  assert.equal(await report({
    results: { 'pr-build': 'failure', 'pr-lint': 'failure', 'pr-plugin-review': 'failure', 'pr-deploy': 'failure' },
    outputs: { 'pr-build': { PREPARE_ARTIFACT_OUTCOME: 'failure' } },
    env: { PLUGIN_REVIEW: JSON.stringify(review) },
  }), 'created');
  assert.equal(comments.length, 1);
  const { body } = comments[0];
  assert.ok(body.startsWith(`${marker}\n## CI report\n`));
  assert.match(body, /\*\*pr-build\*\*: failure\n  - Prepare artifact \(failure\)/);
  assert.match(body, /\*\*pr-lint\*\*: failure\n  - Lint \(failure\)/);
  assert.match(body, /\*\*pr-plugin-review\*\*: failure\n  - Plugin version review \(failure\)/);
  assert.ok(body.includes(`**pr-deploy**: failure\n  - ${deployStep} (failure)`));
  assert.match(body, /\| `demo` \| 1\.0\.0 \| 1\.0\.0 \| 1\.0\.1 \| 1\.1\.0 \| 2\.0\.0 \|/);
  assert.match(body, /plugins\/demo\/skills\/demo\/SKILL\.md/);
  assert.equal(body.match(/Plugin broken: Invalid JSON/g).length, 1);
  assert.doesNotMatch(body, /`bumped`|Plugin demo needs a bump/);
});

test('reports failed setup and upload steps, escaping untrusted names and excluding log text', async () => {
  const build = job('pr-build', { 'Checkout code': 'failure', 'Upload artifact': 'failure', '<tag>|@user': 'failure' });
  build.steps[0].logs = [{ text: 'secret output' }];
  const { report, comments } = fixture({ jobs: jobsWith(build) });
  await report({ results: { 'pr-build': 'failure' } });
  const { body } = comments[0];
  assert.match(body, /Checkout code \(failure\)/);
  assert.match(body, /Upload artifact \(failure\)/);
  assert.match(body, /&lt;tag&gt;&#124;&#64;user/);
  assert.doesNotMatch(body, /secret output/);
  assert.ok(body.includes(`[View CI run](${runUrl}/attempts/1)`));
});

test('falls back to the attempt link for oversized reports', async () => {
  const { report, comments } = fixture({ jobs: jobsWith(job('pr-build', { ['x'.repeat(61000)]: 'failure' })) });
  await report({ results: { 'pr-build': 'failure' } });
  const { body } = comments[0];
  assert.ok(body.startsWith(`${marker}\n## CI report\n`));
  assert.match(body, /report is too large/);
  assert.ok(body.includes(`${runUrl}/attempts/1`));
  assert.ok(Buffer.byteLength(body) < 1000);
});

test('does not resolve when successful jobs have missing, skipped or cancelled required steps', async () => {
  const jobs = jobsWith(
    job('pr-build', {}),
    job('pr-workspaces', { 'Test workspaces': 'cancelled' }),
    job('pr-lint', { Lint: 'skipped' }),
    job('pr-tooling', { 'Test scripts': 'success' }),
    job('pr-e2e', { 'Install browser dependencies': 'success', 'Test browser integrations': null }),
    job('pr-deploy', { 'Extract artifact': 'success' }),
  ).filter(({ name }) => name !== 'pr-plugin-review');
  const { report, comments } = fixture({ jobs, comments: [{ id: 9, body: marker, user: bot }] });
  assert.equal(await report(), 'updated');
  const { body } = comments[0];
  assert.match(body, /Build \(unknown\)/);
  assert.match(body, /Prepare artifact \(unknown\)/);
  assert.match(body, /Test workspaces \(cancelled\)/);
  assert.match(body, /Lint \(skipped\)/);
  assert.match(body, /Validate AI tooling \(unknown\)/);
  assert.match(body, /Test browser integrations \(unknown\)/);
  assert.match(body, /Plugin version review \(unknown\)/);
  assert.ok(body.includes(`${deployStep} (unknown)`));
  assert.doesNotMatch(body, /jobs passed/);
});

test('does not trust successful API conclusions without complete workflow outcomes', async () => {
  const { report, comments } = fixture();
  await report({
    outputs: {
      'pr-build': { PREPARE_ARTIFACT_OUTCOME: '' },
      'pr-tooling': { SCRIPTS_OUTCOME: '', AI_OUTCOME: 'cancelled' },
      'pr-e2e': { BROWSER_SETUP_OUTCOME: 'success', E2E_OUTCOME: 'skipped' },
    },
    env: { PLUGIN_REVIEW: '{}' },
  });
  const { body } = comments[0];
  assert.match(body, /Prepare artifact \(unknown\)/);
  assert.match(body, /Plugin review output \(unknown\)/);
  assert.match(body, /review output could not be read/);
  assert.match(body, /Test scripts \(unknown\)/);
  assert.match(body, /Validate AI tooling \(cancelled\)/);
  assert.match(body, /Test browser integrations \(skipped\)/);
  assert.doesNotMatch(body, /jobs passed/);
});

test('keeps API failures with missing outputs and recorded failures with missing API steps', async () => {
  const { report, comments } = fixture({ jobs: jobsWith(
    job('pr-build', { Build: 'success', 'Prepare artifact': 'timed_out' }),
    job('pr-tooling', { 'Test scripts': 'failure' }),
  ) });
  await report({ results: { 'pr-tooling': 'failure' }, outputs: { 'pr-tooling': {}, 'pr-build': {} } });
  assert.match(comments[0].body, /Prepare artifact \(timed_out\)/);
  assert.match(comments[0].body, /Test scripts \(failure\)/);
  assert.doesNotMatch(comments[0].body, /unknown/);
  const missing = fixture({ jobs: jobsWith(job('pr-build', { Build: 'success' })) });
  await missing.report({
    results: { 'pr-build': 'failure', 'pr-deploy': 'skipped' },
    outputs: { 'pr-build': { PREPARE_ARTIFACT_OUTCOME: 'failure' } },
  });
  assert.match(missing.comments[0].body, /Prepare artifact \(failure\)/);
  assert.doesNotMatch(missing.comments[0].body, /jobs passed/);
});

for (const [scripts, ai] of [['failure', 'failure'], ['failure', 'success'], ['success', 'failure']]) {
  test(`reports both tooling outcomes with scripts=${scripts}, AI=${ai} despite tolerated steps`, async () => {
    const { report, comments } = fixture();
    await report({ results: { 'pr-tooling': 'failure' }, outputs: { 'pr-tooling': { SCRIPTS_OUTCOME: scripts, AI_OUTCOME: ai } } });
    assert.ok(comments[0].body.includes(`**pr-tooling**: failure\n  - Test scripts (${scripts})\n  - Validate AI tooling (${ai})`));
    assert.doesNotMatch(comments[0].body, /\*\*pr-deploy\*\*/);
  });
}

test('combines plugin, lint, tooling and browser setup failures then resolves the same comment', async () => {
  const { report, comments } = fixture({ attempts: { 1: jobsWith(
    job('pr-lint', { Lint: 'failure' }),
    job('pr-plugin-review', { 'Plugin version review': 'failure' }),
    job('pr-e2e', { 'Install browser dependencies': 'failure', 'Test browser integrations': 'skipped' }),
  ) } });
  await report({
    results: { 'pr-lint': 'failure', 'pr-tooling': 'failure', 'pr-e2e': 'failure', 'pr-plugin-review': 'failure' },
    outputs: {
      'pr-tooling': { SCRIPTS_OUTCOME: 'failure', AI_OUTCOME: 'failure' },
      'pr-e2e': { BROWSER_SETUP_OUTCOME: 'failure', E2E_OUTCOME: 'skipped' },
    },
    env: { PLUGIN_REVIEW: JSON.stringify(review) },
  });
  const { body } = comments[0];
  assert.match(body, /\*\*pr-lint\*\*: failure\n  - Lint/);
  assert.match(body, /Test scripts \(failure\)\n  - Validate AI tooling \(failure\)/);
  assert.match(body, /Install browser dependencies \(failure\)\n  - Test browser integrations \(skipped\)/);
  assert.equal(body.match(/Install browser dependencies/g).length, 1);
  assert.match(body, /plugins\/demo\/skills\/demo\/SKILL\.md/);
  assert.doesNotMatch(body, /Test browser integrations \(failure\)|\*\*pr-build\*\*|\*\*pr-deploy\*\*/);
  assert.equal(await report({ attempt: 2 }), 'updated');
  assert.equal(comments.length, 1);
  assert.match(comments[0].body, /jobs passed/);
  assert.doesNotMatch(comments[0].body, /Lint|Plugin version review|Test browser integrations/);
});

test('reports a failed build prerequisite without inventing test outcomes or missing log links', async () => {
  const { report, comments } = fixture({ jobs: jobsWith(
    job('pr-build', { Build: 'failure' }),
    job('pr-tooling', { 'Require successful build': 'failure' }),
    job('pr-e2e', {}),
  ) });
  await report({
    results: { 'pr-build': 'failure', 'pr-deploy': 'skipped', 'pr-tooling': 'failure', 'pr-e2e': 'failure' },
    outputs: {
      'pr-build': { PREPARE_ARTIFACT_OUTCOME: 'skipped', LOG_ATTEMPT: '1', LOG_URL: `${runUrl}/artifacts/10` },
      'pr-tooling': { LOG_ATTEMPT: '1', LOG_URL: '' }, 'pr-e2e': { LOG_ATTEMPT: '1' },
    },
  });
  const { body } = comments[0];
  assert.match(body, /\*\*pr-build\*\*: failure\n  - Build \(failure\)/);
  assert.match(body, /ci-logs-pr-build-1/);
  assert.match(body, /\*\*pr-tooling\*\*: failure\n  - Require successful build \(failure\)/);
  assert.match(body, /pr-deploy \| skipped \(blocked by pr-build\)/);
  assert.doesNotMatch(body, /Test scripts|Validate AI tooling|Test browser integrations|unknown|ci-logs-pr-(tooling|e2e)|\*\*pr-deploy\*\*/);
});

test('explains blocked deployment without treating skipped workspace tests or deploy as failed', async () => {
  const { report, comments } = fixture({ jobs: jobsWith(job('pr-workspaces', {
    'Download test inputs': 'failure', 'Test workspaces': 'skipped',
  })) });
  await report({ results: { 'pr-workspaces': 'failure', 'pr-deploy': 'skipped' } });
  const { body } = comments[0];
  assert.match(body, /\*\*pr-workspaces\*\*: failure\n  - Download test inputs \(failure\)/);
  assert.match(body, /Test workspaces \(skipped\)/);
  assert.match(body, /pr-deploy \| skipped \(blocked by pr-workspaces\)/);
  assert.doesNotMatch(body, /Test workspaces \(failure\)|\*\*pr-deploy\*\*/);
});

test('reports missing, skipped, cancelled and failed jobs even without step details', async () => {
  const { report, comments } = fixture({ jobs: successJobs.filter(({ name }) =>
    !['pr-workspaces', 'pr-lint', 'pr-tooling', 'pr-e2e', 'pr-deploy'].includes(name)) });
  await report({
    results: { 'pr-workspaces': 'failure', 'pr-lint': undefined, 'pr-tooling': 'cancelled', 'pr-e2e': 'skipped', 'pr-deploy': 'skipped' },
    outputs: { 'pr-tooling': {} },
  });
  const { body } = comments[0];
  assert.match(body, /\*\*pr-workspaces\*\*: failure/);
  assert.match(body, /\*\*pr-lint\*\*: unknown/);
  assert.match(body, /\*\*pr-tooling\*\*: cancelled/);
  assert.match(body, /\*\*pr-e2e\*\*: skipped/);
  assert.match(body, /pr-deploy \| skipped \(blocked by pr-workspaces\)/);
  assert.doesNotMatch(body, /Install browser dependencies|Test scripts|Test workspaces|jobs passed/);
});

test('treats unexplained skips and cancellations as incomplete, including skipped build and deploy', async () => {
  const { report, comments } = fixture();
  await report({ results: { 'pr-build': 'skipped' } });
  assert.match(comments[0].body, /\*\*pr-build\*\*: skipped/);
  assert.doesNotMatch(comments[0].body, /jobs passed/);
  await report({ results: { 'pr-lint': 'cancelled', 'pr-tooling': 'skipped', 'pr-e2e': 'cancelled', 'pr-deploy': 'skipped' } });
  const { body } = comments[0];
  assert.match(body, /\*\*pr-lint\*\*: cancelled/);
  assert.match(body, /\*\*pr-tooling\*\*: skipped/);
  assert.match(body, /\*\*pr-e2e\*\*: cancelled/);
  assert.match(body, /\*\*pr-deploy\*\*: skipped/);
  assert.doesNotMatch(body, /blocked by|jobs passed/);
});

test('replaces an earlier workspace failure with the cancellation from its partial rerun', async () => {
  const { report, comments } = fixture({ attempts: {
    1: jobsWith(job('pr-workspaces', { 'Test workspaces': 'failure' })),
    2: [job('pr-workspaces', { 'Test workspaces': 'cancelled' }), job('pr-deploy', {})],
  } });
  await report({ results: { 'pr-workspaces': 'failure', 'pr-deploy': 'skipped' } });
  assert.match(comments[0].body, /\*\*pr-workspaces\*\*: failure\n  - Test workspaces \(failure\)/);
  assert.match(comments[0].body, /pr-deploy \| skipped \(blocked by pr-workspaces\)/);
  assert.doesNotMatch(comments[0].body, /\*\*pr-deploy\*\*/);
  await report({ results: { 'pr-workspaces': 'cancelled', 'pr-deploy': 'skipped' }, attempt: 2 });
  const { body } = comments[0];
  assert.match(body, /\*\*pr-workspaces\*\*: cancelled\n  - Test workspaces \(cancelled\)/);
  assert.match(body, /pr-deploy \| skipped \(blocked by pr-workspaces\)/);
  assert.doesNotMatch(body, /Test workspaces \(failure\)/);
});

test('keeps the latest steps and the actual uploaded log for each job across partial reruns', async () => {
  const { report, comments } = fixture({ attempts: {
    1: jobsWith(
      job('pr-changeset', { 'Update changeset comment': 'failure' }),
      job('pr-build', { Build: 'failure' }),
      job('pr-lint', { Lint: 'failure' }),
      job('pr-tooling', { 'Test scripts': 'failure', 'Validate AI tooling': 'success' }),
      job('pr-plugin-review', { 'Plugin version review': 'failure' }),
      job('pr-e2e', { 'Earlier setup failure': 'failure', 'Install browser dependencies': 'failure', 'Test browser integrations': 'skipped' }),
      job('pr-deploy', { 'Earlier deploy failure': 'failure' }),
    ),
    2: [
      job('pr-build', { Build: 'success', 'Prepare artifact': 'success' }),
      job('pr-e2e', { 'Install browser dependencies': 'success', 'Test browser integrations': 'failure' }),
    ],
    3: [job('pr-deploy', { 'Extract artifact': 'failure', [deployStep]: 'failure' }), job('pr-lint', { 'Wrong attempt': 'failure' })],
  } });
  const lintUrl = `${runUrl}/artifacts/18`;
  const e2eUrl = `${runUrl}/artifacts/29`;
  await report({
    results: {
      'pr-changeset': 'failure', 'pr-lint': 'failure', 'pr-tooling': 'failure',
      'pr-e2e': 'failure', 'pr-plugin-review': 'failure', 'pr-deploy': 'failure',
    },
    outputs: {
      'pr-lint': { LOG_ATTEMPT: '1', LOG_URL: lintUrl },
      'pr-tooling': {},
      'pr-e2e': { ...browser, E2E_OUTCOME: 'failure', LOG_ATTEMPT: '2', LOG_URL: e2eUrl },
    },
    attempt: 3,
  });
  const { body } = comments[0];
  assert.ok(body.includes(`[View CI run](${runUrl}/attempts/3)`));
  assert.match(body, /Update changeset comment \(failure\)/);
  assert.match(body, /Test scripts \(failure\)\n  - Validate AI tooling \(success\)/);
  assert.match(body, /Plugin version review \(failure\)/);
  assert.match(body, /Extract artifact \(failure\)/);
  assert.ok(body.includes(`${deployStep} (failure)`));
  assert.ok(body.includes(`Lint (failure)\n  - Log artifact: [\`ci-logs-pr-lint-1\`](${lintUrl})`));
  assert.ok(body.includes(`Test browser integrations (failure)\n  - Log artifact: [\`ci-logs-pr-e2e-2\`](${e2eUrl})`));
  assert.doesNotMatch(body, /Earlier|Wrong attempt|unknown|\*\*pr-build\*\*|Install browser dependencies \(failure\)|Test browser integrations \(skipped\)/);
});

test('a clean partial rerun removes old failures and their links from the same comment', async () => {
  const { report, comments } = fixture({ attempts: {
    1: jobsWith(
      job('pr-lint', { Lint: 'failure' }),
      job('pr-e2e', { 'Install browser dependencies': 'success', 'Test browser integrations': 'failure' }),
    ),
    2: [
      job('pr-lint', { Lint: 'success', 'Post Checkout code': 'skipped' }),
      job('pr-e2e', { 'Install browser dependencies': 'success', 'Test browser integrations': 'success' }),
    ],
  } });
  await report({
    results: { 'pr-lint': 'failure', 'pr-e2e': 'failure' },
    outputs: { 'pr-e2e': { ...browser, E2E_OUTCOME: 'failure', LOG_ATTEMPT: '1', LOG_URL: `${runUrl}/artifacts/20` } },
  });
  assert.match(comments[0].body, /ci-logs-pr-e2e-1/);
  assert.equal(await report({ attempt: 2 }), 'updated');
  assert.equal(comments.length, 1);
  assert.match(comments[0].body, /jobs passed/);
  assert.ok(comments[0].body.includes(`${runUrl}/attempts/2`));
  assert.doesNotMatch(comments[0].body, /ci-logs|Test browser integrations|Lint/);
});

const newPlugin = { ...plugin, plugin: 'new', baseVersion: null, candidates: null, bumpRequired: false };

test('accepts a new plugin without a base version, but never resolves an unreported bump or violation', async () => {
  const { report, comments } = fixture();
  const valid = { ...cleanReview, versionReviews: [newPlugin] };
  assert.equal(await report({ env: { PLUGIN_REVIEW: JSON.stringify(valid) } }), 'unchanged');
  assert.deepEqual(comments, []);
  await report({ env: { PLUGIN_REVIEW: JSON.stringify({ ...cleanReview, versionReviews: [plugin] }) } });
  assert.match(comments[0].body, /demo.*1\.0\.1.*1\.1\.0.*2\.0\.0/);
  await report({ env: { PLUGIN_REVIEW: JSON.stringify({ ...cleanReview, violations: ['Version decreased'] }) } });
  assert.match(comments[0].body, /Version decreased/);
  assert.doesNotMatch(comments[0].body, /jobs passed/);
});

test('keeps build and lint failures visible alongside missing, malformed or failing plugin output', async () => {
  const unreadable = /review output could not be read/;
  for (const [output, expected] of [
    [undefined, /review output was unavailable/],
    ['{', unreadable],
    [JSON.stringify({ ...cleanReview, errors: [42] }), unreadable],
    [JSON.stringify({ ...cleanReview, versionReviews: [{ ...plugin, files: [1] }] }), unreadable],
    [JSON.stringify({ ...cleanReview, versionReviews: [{ ...plugin, baseVersion: null, candidates: null }] }), unreadable],
    [JSON.stringify({ ...cleanReview, violations: [42] }), unreadable],
    [JSON.stringify({ ...cleanReview, versionReviews: [{ plugin: 'broken' }] }), unreadable],
    [JSON.stringify({ ...cleanReview, versionReviews: [{ ...plugin, candidates: null }] }), unreadable],
    [JSON.stringify({ ...cleanReview, versionReviews: [{ ...plugin, candidates: { ...plugin.candidates, patch: 1 } }] }), unreadable],
    [JSON.stringify({ ...cleanReview, versionReviews: [newPlugin], errors: ['another review error'] }), /another review error/],
    [JSON.stringify(review), /Plugin broken: Invalid JSON/],
  ]) {
    const { report, comments } = fixture({ jobs: jobsWith(
      job('pr-build', { Build: 'failure', 'Prepare artifact': 'skipped' }),
      job('pr-lint', { Lint: 'failure' }),
      job('pr-plugin-review', { 'Plugin version review': 'failure' }),
    ) });
    await report({
      results: { 'pr-build': 'failure', 'pr-lint': 'failure', 'pr-plugin-review': 'failure' },
      outputs: { 'pr-build': { PREPARE_ARTIFACT_OUTCOME: 'skipped' } },
      env: { PLUGIN_REVIEW: output },
    });
    const { body } = comments[0];
    assert.match(body, expected);
    assert.match(body, /\*\*pr-build\*\*: failure\n  - Build \(failure\)/);
    assert.match(body, /\*\*pr-lint\*\*: failure\n  - Lint \(failure\)/);
  }
});

test('writer emits only the review fields as one plain JSON line even when review fails', () => {
  const cwd = mkdtempSync(join(tmpdir(), 'plugin-review-'));
  const output = join(cwd, 'github-output');
  try {
    const writer = fileURLToPath(new URL('../render-ci-failure-report.mjs', import.meta.url));
    const result = spawnSync(process.execPath, [writer], {
      cwd, env: { ...process.env, GITHUB_OUTPUT: output, PLUGIN_BASE_REF: 'invalid\nbase' }, encoding: 'utf8',
    });
    assert.equal(result.status, 1, result.stderr);
    const raw = readFileSync(output, 'utf8');
    assert.match(raw, /^review=\{[^\r\n]+\}\n$/);
    const value = JSON.parse(raw.slice('review='.length));
    assert.deepEqual(Object.keys(value).sort(), ['errors', 'versionReviews', 'violations']);
    assert.deepEqual(value.versionReviews, []);
    assert.ok(Array.isArray(value.errors));
    assert.ok(Array.isArray(value.violations));
    assert.deepEqual(value.violations, value.errors);
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
});

test('only a deliberate Dependabot preview skip is exempt from required job reporting', async () => {
  for (const name of ['pr-workspaces', 'pr-tooling', 'pr-e2e', 'pr-lint', 'pr-coverage', 'pr-changeset', 'pr-deploy']) {
    for (const result of ['failure', 'cancelled', 'skipped', undefined]) {
      for (const required of [true, false]) {
        const { report, comments } = fixture();
        await report({ results: { [name]: result }, env: { DEPLOY_REQUIRED: String(required) } });
        if (!required && name === 'pr-deploy' && result === 'skipped') {
          assert.deepEqual(comments, []);
        } else {
          assert.ok(comments[0].body.includes(`**${name}**: ${result ?? 'unknown'}`));
        }
      }
    }
  }
});

test('coverage failures do not hide tooling outcomes or a successful preview', async () => {
  const { report, comments } = fixture({ jobs: jobsWith(
    job('pr-coverage', { 'Upload coverage to Codecov': 'failure' }),
    job('pr-tooling', { 'Test scripts': 'failure', 'Validate AI tooling': 'success' }),
  ) });
  await report({ results: { 'pr-coverage': 'failure', 'pr-tooling': 'failure' },
    outputs: { 'pr-tooling': { ...tooling, SCRIPTS_OUTCOME: 'failure' } } });
  const { body } = comments[0];
  assert.match(body, /Upload coverage to Codecov \(failure\)/);
  assert.match(body, /Validate AI tooling \(success\)/);
  assert.match(body, /pr-deploy \| success/);
});

test('plugin paths and step names cannot alter report markup or mention users', async () => {
  const hostile = { ...plugin, plugin: 'demo|@team', files: ['plugins/demo/<tag>|@team', 'plugins/demo/<TAG>|@team'] };
  const { report, comments } = fixture({ jobs: jobsWith(job('pr-lint', { 'Test | @team\n<script><ScRiPt>': 'failure' })) });
  await report({ results: { 'pr-lint': 'failure', 'pr-plugin-review': 'failure' },
    env: { PLUGIN_REVIEW: JSON.stringify({ ...review, versionReviews: [hostile] }) } });
  const { body } = comments[0];
  assert.doesNotMatch(body, /@team|<script>|<tag>/i);
  for (const escaped of ['&lt;script&gt;', '&lt;ScRiPt&gt;', '&lt;tag&gt;', '&lt;TAG&gt;', '&#64;team', '&#124;']) {
    assert.ok(body.includes(escaped), `missing escaped ${escaped}`);
  }
});

test('the report step publishes failed checks but propagates publication errors', async (t) => {
  const root = new URL('../../../', import.meta.url);
  const caller = parse(readFileSync(new URL('.github/workflows/ci-pr.yml', root), 'utf8'));
  const { jobs } = parse(readFileSync(new URL(Object.values(caller.jobs)[0].uses, root), 'utf8'));
  const { script } = jobs['pr-report'].steps.find((step) => step.with?.script).with;
  const AsyncFunction = (async () => {}).constructor;
  const publish = new AsyncFunction('github', 'context', 'process', 'core', script);
  const { github, comments } = fixture();
  const run = () => publish(github, { ...context }, {
    env: { GITHUB_WORKSPACE: fileURLToPath(root), GITHUB_RUN_ATTEMPT: '1' },
  }, { setFailed: assert.fail });
  const saved = process.env;
  t.after(() => { process.env = saved; });
  process.env = { ...saved, PLUGIN_REVIEW: JSON.stringify(cleanReview), JOB_RESULTS: JSON.stringify({ 'pr-workspaces': { result: 'failure' } }) };
  await run();
  assert.match(comments[0].body, /\*\*pr-workspaces\*\*: failure/);
  github.rest.issues.updateComment = async () => { throw new Error('Publication failed'); };
  await assert.rejects(run(), /Publication failed/);
});
