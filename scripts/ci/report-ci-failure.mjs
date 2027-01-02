import { collectJobs, getLogArtifact } from './lib/job-attempts.mjs';
import { parsePluginReview } from './lib/parse-plugin-review.mjs';
import { isCurrentPull, publishReport } from './lib/publish-ci-report.mjs';
import { renderReport } from './lib/render-ci-report.mjs';
import { requiredSteps } from './lib/report-config.mjs';

const failures = ['failure', 'cancelled', 'timed_out', 'action_required'];

function stepOutcome(result, conclusion, outputKey, outputs) {
  const raw = outputKey && outputs[outputKey];
  // A tolerated failure can have a successful API conclusion. Never discard a known failure.
  if (failures.includes(raw)) return raw;
  if (failures.includes(conclusion)) return conclusion;
  if (raw === 'skipped' || conclusion === 'skipped') return 'skipped';
  if (result === 'success' && (conclusion !== 'success' || (outputKey && raw !== 'success'))) {
    return 'unknown';
  }
  // A failed prerequisite can prevent the step from running at all.
  if (raw === 'success' || conclusion === 'success') return 'success';
}

function describeJob(name, checks, needs, job, reviewFailed) {
  const { result = 'unknown', outputs = {} } = needs[name] ?? {};
  const steps = [];
  if (result === 'skipped' || result === 'unknown') {
    const blockedBy = name === 'pr-deploy' && result === 'skipped'
      ? ['pr-build', 'pr-test-workspaces'].filter((id) => needs[id] && needs[id].result !== 'success')
      : [];
    return { name, result, steps, blockedBy };
  }

  const apiSteps = job?.steps ?? [];
  for (const step of apiSteps) {
    if (failures.includes(step.conclusion) && !checks.some(([label]) => label === step.name)) {
      steps.push({ label: step.name, outcome: step.conclusion });
    }
  }
  for (const [label, outputKey] of checks) {
    const step = apiSteps.find((entry) => entry.name === label);
    const outcome = stepOutcome(result, step?.conclusion, outputKey, outputs);
    // Show both sides of paired checks, even when only one failed.
    if (outcome && (outcome !== 'success' || name === 'pr-check-tooling' || name === 'pr-test-e2e')) {
      steps.push({ label, outcome });
    }
  }
  if (name === 'pr-review-plugins' && result === 'success' && reviewFailed) {
    steps.push({ label: 'Plugin review output', outcome: 'unknown' });
  }
  return { name, result, steps, logs: getLogArtifact(name, outputs) };
}

export async function reportCiFailure({ github, context, env = process.env }) {
  const { owner, repo } = context.repo;
  const { head } = context.payload.pull_request;
  if (head.repo?.full_name !== `${owner}/${repo}`) return 'skipped';
  if (!await isCurrentPull(github, context)) return 'stale';

  const needs = JSON.parse(env.JOB_RESULTS);
  const collected = await collectJobs(github, context, needs);
  const review = parsePluginReview(env.PLUGIN_REVIEW);
  const bumpRequired = review.versionReviews.some((entry) => entry.bumpRequired);
  // The writers already describe bump violations in the version table.
  const reviewErrors = bumpRequired || !review.violations.length
    ? review.errors : [...new Set([...review.errors, ...review.violations])];
  const jobs = Object.entries(requiredSteps)
    .filter(([name]) => !(name === 'pr-deploy' && env.DEPLOY_REQUIRED === 'false' && needs['pr-deploy']?.result === 'skipped'))
    .map(([name, checks]) => describeJob(name, checks, needs, collected.get(name), bumpRequired || reviewErrors.length > 0));
  const runUrl = `${context.serverUrl}/${owner}/${repo}/actions/runs/${context.runId}/attempts/${context.runAttempt}`;
  const { body, resolved } = renderReport({ jobs, review, reviewErrors, runUrl, headSha: head.sha });
  return publishReport({ github, context, body, resolved });
}
