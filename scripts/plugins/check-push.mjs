import { readFileSync } from 'node:fs';
import { renderVersionReviewSection } from './lib/plugin-version-report.mjs';
import { reviewPluginVersions } from './lib/validate-plugin-versions.mjs';

const base = process.env.PLUGIN_BASE_REF || 'origin/main';
const checked = new Set();
for (const line of readFileSync(0, 'utf8').trim().split('\n')) {
  const [, oid, target] = line.split(' ');
  if (!target?.startsWith('refs/heads/') || /^0+$/.test(oid) || checked.has(oid)) continue;
  checked.add(oid);
  try {
    const review = reviewPluginVersions(process.cwd(), base, oid);
    if (!review.violations.length) continue;
    console.error(`Cannot push ${target} against ${base}.`);
    for (const error of review.errors) console.error(error);
    const report = renderVersionReviewSection(review);
    if (report) {
      console.error(report);
      console.error(`Ask your coding agent to review ${base}...${oid} and recommend patch, minor or major for each plugin with compatibility evidence.`);
    }
  } catch (error) {
    console.error(`Cannot check ${target}: ${error.message}. Fetch ${base} or set PLUGIN_BASE_REF to the PR base.`);
  }
  process.exitCode = 1;
}
