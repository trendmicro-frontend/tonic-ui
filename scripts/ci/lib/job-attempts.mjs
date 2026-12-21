// Partial reruns list only the jobs that ran in that attempt. Never replace newer steps.
export async function collectJobs(github, context, needs) {
  const { owner, repo } = context.repo;
  const required = Object.keys(needs).filter((name) => needs[name].result !== 'skipped');
  const jobs = new Map();
  for (let attempt = context.runAttempt; attempt > 0; attempt -= 1) {
    const attemptJobs = await github.paginate(github.rest.actions.listJobsForWorkflowRunAttempt, {
      owner, repo, run_id: context.runId, attempt_number: attempt, per_page: 100,
    });
    for (const job of attemptJobs) {
      // GitHub prefixes reusable workflow jobs with the caller's display name.
      const name = job.name.replace(/^Checks \/ /, '');
      const recorded = needs[name]?.outputs?.LOG_ATTEMPT;
      if (!jobs.has(name) && (!recorded || Number(recorded) === attempt)) {
        jobs.set(name, job);
      }
    }
    if (required.every((name) => jobs.has(name))) break;
  }
  return jobs;
}

export function getLogArtifact(name, outputs = {}) {
  const { LOG_ATTEMPT: attempt, LOG_URL: url } = outputs;
  // An early prerequisite failure can leave no log files to upload.
  if (attempt && url) return { name: `ci-logs-${name}-${attempt}`, url };
}
