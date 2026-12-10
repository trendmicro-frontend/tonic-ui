const cell = (value) => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('|', '&#124;').replaceAll('@', '&#64;').replace(/[\r\n]/g, ' ');
const code = (value) => {
  const text = cell(value);
  const ticks = '`'.repeat(Math.max(1, ...Array.from(text.matchAll(/`+/g), (match) => match[0].length + 1)));
  return `${ticks}${text.includes('`') ? ` ${text} ` : text}${ticks}`;
};

export function renderVersionReviewSection(review) {
  const required = review.versionReviews.filter((entry) => entry.bumpRequired);
  if (required.length === 0) return '';
  const rows = required.map((entry) => `| ${code(entry.plugin)} | ${cell(entry.baseVersion)} | ${cell(entry.currentVersion)} | ${cell(entry.candidates.patch)} | ${cell(entry.candidates.minor)} | ${cell(entry.candidates.major)} |`);
  const files = required.map((entry) => [
    `- ${code(entry.plugin)}`,
    ...entry.files.map((path) => `  - ${code(path)}`),
  ].join('\n'));
  return [
    '### Plugin version review',
    '',
    'Changed plugin delivery files require a `version` above the PR base. Plugin versions must not decrease. Review the following:',
    '',
    '| Plugin | Base | Current | Patch | Minor | Major |',
    '| --- | --- | --- | --- | --- | --- |',
    ...rows,
    '',
    '<details>',
    '<summary>Delivery changes or manifest paths</summary>',
    '',
    ...files,
    '',
    '</details>',
    '',
    'Choose patch for compatible fixes, minor for backward-compatible capabilities, or major for incompatible instructions, outputs or CLI contracts. A file diff cannot determine compatibility; author review is required.',
    '',
    'Increase `version` in each listed `plugins/<name>/.claude-plugin/plugin.json`, then run `node scripts/plugins/sync-plugin-marketplace-metadata.mjs --write` and commit both changes.',
  ].join('\n');
}
