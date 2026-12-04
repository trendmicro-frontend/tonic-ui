import { marker } from './render-ci-report.mjs';

export async function publishReport({ github, context, body, resolved }) {
  const { owner, repo } = context.repo;
  const event = context.payload.pull_request;
  const issue_number = event.number;
  const current = await github.rest.pulls.get({ owner, repo, pull_number: issue_number });
  if (current.data.head.sha !== event.head.sha || current.data.base.sha !== event.base.sha) return;
  const runs = await github.paginate(github.rest.actions.listWorkflowRuns, {
    owner, repo, workflow_id: 'ci-pr.yml', event: 'pull_request', head_sha: event.head.sha, per_page: 100,
  });
  if (runs.some((run) => (run.id === context.runId && run.run_attempt > context.runAttempt)
      || (run.run_number > context.runNumber && (run.pull_requests?.length
        ? run.pull_requests.some((pr) => pr.number === issue_number)
        : run.head_sha === event.head.sha)))) {
    return;
  }
  const comments = await github.paginate(github.rest.issues.listComments, { owner, repo, issue_number, per_page: 100 });
  const owned = comments.filter((entry) => entry.user?.login === 'github-actions[bot]');
  const comment = owned.find((entry) => entry.body?.split('\n').includes(marker))
    ?? owned.find((entry) => entry.body?.startsWith('## CI failure report\n'));
  const latest = await github.rest.pulls.get({ owner, repo, pull_number: issue_number });
  if (latest.data.head.sha !== event.head.sha || latest.data.base.sha !== event.base.sha) return;
  if (comment) {
    await github.rest.issues.updateComment({ owner, repo, comment_id: comment.id, body });
  } else if (!resolved) {
    await github.rest.issues.createComment({ owner, repo, issue_number, body });
  }
}
