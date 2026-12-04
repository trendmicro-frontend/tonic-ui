import { renderVersionReviewSection } from '../../plugins/lib/plugin-version-report.mjs';

export const marker = '<!-- tonic-ui-ci-build-report -->';
const escapeText = (value) => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('@', '&#64;').replace(/[\r\n]/g, ' ');

export function renderResolvedReport(runUrl) {
  return [marker, '## CI failure report', '',
    `The build, plugin version review and any required deploy jobs passed. [View workflow run](${runUrl}).`,
  ].join('\n');
}

export function renderFailureReport({ steps, review, jobResult, pluginResult = 'success', runUrl }) {
  const failed = steps.filter((step) => step.outcome === 'failure' || step.outcome === 'cancelled');
  const incomplete = steps.filter((step) => step.outcome !== 'success' && step.outcome !== 'failure' && step.outcome !== 'cancelled');
  if (jobResult === 'success' && pluginResult === 'success' && failed.length === 0 && incomplete.length === 0 && !review?.errors?.length && !review?.violations?.length) {
    return '';
  }
  const reported = [...failed, ...incomplete];
  const lines = [marker, '## CI failure report', '',
    `Scope: build (result: ${escapeText(jobResult || 'unknown')}), plugin version review (result: ${escapeText(pluginResult || 'unknown')}) and any required deploy. [View workflow run](${runUrl}).`,
  ];
  if (reported.length > 0) {
    lines.push('', '| Step | Result |', '| --- | --- |',
      ...reported.map((step) => `| ${escapeText(step.label).replaceAll('|', '&#124;')} | ${escapeText(step.outcome || 'unknown').replaceAll('|', '&#124;')} |`));
  }
  const versionReview = review ? renderVersionReviewSection(review) : '';
  if (versionReview) lines.push('', versionReview);
  const violations = versionReview ? [] : review?.violations?.filter((violation) => !review.errors?.includes(violation)) ?? [];
  if (violations.length) lines.push('', '### Plugin version review violations', '', ...violations.map((violation) => `- ${escapeText(violation)}`));
  if (review?.errors?.length) lines.push('', '### Plugin version review errors', '', ...review.errors.map((error) => `- ${escapeText(error)}`));
  const body = lines.join('\n');
  if (Buffer.byteLength(body) > 60000) {
    return [marker, '## CI failure report', '', `The report is too large to include here. [View workflow run](${runUrl}) for details.`].join('\n');
  }
  return body;
}
