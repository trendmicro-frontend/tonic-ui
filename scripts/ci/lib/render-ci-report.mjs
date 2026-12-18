import { marker, renderPluginReview } from './report-config.mjs';

const title = '## CI report';
const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '|': '&#124;', '`': '&#96;', '@': '&#64;', '\r': ' ', '\n': ' ' };
const escape = (value) => String(value).replace(/[&<>|`@\r\n]/g, (char) => entities[char]);

export function renderReport({ jobs, review, reviewErrors, runUrl, headSha }) {
  const failed = jobs.filter((job) => !job.blockedBy?.length
    && (job.result !== 'success' || job.steps.some((step) => step.outcome !== 'success')));
  const versionReview = renderPluginReview(review);
  const lines = [marker, title, '', `Commit: \`${escape(headSha)}\` · [View CI run](${runUrl})`, ''];
  if (!failed.length && !versionReview && !reviewErrors.length) {
    lines.push(`All CI jobs passed: ${jobs.map((job) => job.name).join(', ')}.`);
    return { body: lines.join('\n'), resolved: true };
  }

  lines.push('| Job | Result |', '| --- | --- |');
  for (const job of jobs) {
    const reason = job.blockedBy?.length ? ` (blocked by ${job.blockedBy.join(', ')})` : '';
    lines.push(`| ${escape(job.name)} | ${escape(job.result + reason)} |`);
  }
  if (versionReview) {
    lines.push('', versionReview);
  }
  if (reviewErrors.length) {
    lines.push('', '### Plugin review errors', '');
    for (const error of reviewErrors) lines.push(`- ${escape(error)}`);
  }
  if (failed.length) {
    lines.push('', '### Failed or incomplete jobs', '');
    for (const job of failed) {
      lines.push(`- **${escape(job.name)}**: ${escape(job.result)}`);
      for (const { label, outcome } of job.steps) {
        lines.push(`  - ${escape(label)} (${escape(outcome)})`);
      }
      if (job.logs) {
        lines.push(`  - Log artifact: [\`${escape(job.logs.name)}\`](${job.logs.url})`);
      }
    }
  }
  const body = lines.join('\n');
  if (Buffer.byteLength(body) > 60000) {
    const message = `The report is too large to include here. [View CI run](${runUrl}) for the complete failure details.`;
    return { body: [marker, title, '', message].join('\n'), resolved: false };
  }
  return { body, resolved: false };
}
