import { marker } from './report-config.mjs';

export async function isCurrentPull(github, context) {
  const { owner, repo } = context.repo;
  const event = context.payload.pull_request;
  const { data: pull } = await github.rest.pulls.get({ owner, repo, pull_number: event.number });
  return pull.state === 'open' && pull.head.sha === event.head.sha && pull.base.sha === event.base.sha;
}

export async function publishReport({ github, context, body, resolved }) {
  const { owner, repo } = context.repo;
  const { head, number: issue_number } = context.payload.pull_request;
  const runs = await github.paginate(github.rest.actions.listWorkflowRuns, {
    owner, repo, workflow_id: 'ci-pr.yml', branch: head.ref, event: 'pull_request', per_page: 100,
  });
  const superseded = runs.some((run) => {
    if (run.id === context.runId) return run.run_attempt > context.runAttempt;
    if (run.run_number <= context.runNumber || run.display_title === 'ci-pr (metadata only)') return false;
    // An explicit PR association takes precedence over another PR sharing the same head.
    return run.pull_requests?.length
      ? run.pull_requests.some((pr) => pr.number === issue_number)
      : run.head_sha === head.sha && run.head_branch === head.ref;
  });
  if (superseded) return 'stale';

  const comments = await github.paginate(github.rest.issues.listComments, { owner, repo, issue_number, per_page: 100 });
  const existing = comments.find((comment) => comment.user?.login === 'github-actions[bot]'
    && comment.body?.split('\n').includes(marker));
  // The PR may have changed while collecting jobs, runs and comments.
  if (!await isCurrentPull(github, context)) return 'stale';
  if (existing) {
    await github.rest.issues.updateComment({ owner, repo, comment_id: existing.id, body });
    return 'updated';
  }
  if (resolved) return 'unchanged';
  await github.rest.issues.createComment({ owner, repo, issue_number, body });
  return 'created';
}
