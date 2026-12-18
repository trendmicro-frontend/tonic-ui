import { renderFailureReport, renderResolvedReport } from './lib/render-ci-report.mjs';
import { publishReport } from './lib/publish-ci-report.mjs';
import { getJobFailures } from './check-outcomes.mjs';
import { parsePluginReview } from './lib/parse-plugin-review.mjs';

export async function reportCiFailure({ github, context }) {
  if (context.payload.pull_request.head.repo?.full_name !== `${context.repo.owner}/${context.repo.repo}`) return false;
  const { owner, repo } = context.repo;
  const results = JSON.parse(process.env.JOB_RESULTS);
  const jobs = [];
  const failures = getJobFailures(results, process.env.DEPLOY_REQUIRED !== 'false');
  const requiredJobs = ['pr-build', 'plugin-review', ...failures.map(({ name }) => name)];
  for (let attempt = context.runAttempt; attempt > 0; attempt -= 1) {
    const attemptJobs = await github.paginate(github.rest.actions.listJobsForWorkflowRunAttempt, {
      owner, repo, run_id: context.runId, attempt_number: attempt, per_page: 100,
    });
    for (const job of attemptJobs) {
      if (!jobs.some((entry) => entry.name === job.name)) jobs.push(job);
    }
    if (requiredJobs.every((name) => jobs.some((job) => job.name === name))) break;
  }
  const build = jobs.find((job) => job.name === 'pr-build');
  const plugin = jobs.find((job) => job.name === 'plugin-review');
  const jobResult = process.env.BUILD_RESULT;
  const steps = build?.steps?.map((step) => ({ label: step.name, outcome: step.conclusion ?? step.status })) ?? [];
  const artifact = steps.find((step) => step.label === 'Prepare artifact');
  if (artifact && process.env.PREPARE_ARTIFACT_OUTCOME) artifact.outcome = process.env.PREPARE_ARTIFACT_OUTCOME;
  if (!artifact && process.env.PREPARE_ARTIFACT_OUTCOME === 'failure') steps.push({ label: 'Prepare artifact', outcome: 'failure' });
  if (process.env.PLUGIN_RESULT !== 'success') {
    steps.push(...(plugin?.steps ?? []).filter((step) => step.conclusion === 'failure' || step.conclusion === 'cancelled')
      .map((step) => ({ label: `Plugin review: ${step.name}`, outcome: step.conclusion })));
  }
  for (const { name, outcome } of failures) {
    steps.push({ label: `${name} job`, outcome });
    const job = jobs.find((entry) => entry.name === name);
    for (const step of job?.steps ?? []) {
      if (step.conclusion !== 'success') {
        steps.push({ label: `${name}: ${step.name}`, outcome: step.conclusion ?? step.status });
      }
    }
  }
  if (jobResult === 'success' && !build?.steps?.length) steps.push({ label: 'Build step results', outcome: 'unknown' });
  if (process.env.PLUGIN_RESULT === 'success' && !plugin?.steps?.length) steps.push({ label: 'Plugin review step results', outcome: 'unknown' });
  const review = parsePluginReview(process.env.PLUGIN_REVIEW);
  if (process.env.PLUGIN_RESULT === 'success' && (review.errors.length || review.violations.length || review.versionReviews.some((entry) => entry.bumpRequired))) {
    steps.push({ label: 'Plugin review output', outcome: 'unknown' });
  }
  if (jobResult === 'success' && (!artifact || !process.env.PREPARE_ARTIFACT_OUTCOME)) steps.push({ label: 'Artifact preparation outcome', outcome: 'unknown' });
  const runUrl = `${context.serverUrl}/${owner}/${repo}/actions/runs/${context.runId}/attempts/${context.runAttempt}`;
  const failure = renderFailureReport({ steps, review, jobResult, pluginResult: process.env.PLUGIN_RESULT, runUrl });
  await publishReport({ github, context, body: failure || renderResolvedReport(runUrl), resolved: !failure });
  return Boolean(failure);
}
