#!/usr/bin/env node
import { appendFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { reviewPluginVersions } from '../plugins/lib/validate-plugin-versions.mjs';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
let review;
try {
  review = reviewPluginVersions(repoRoot, process.env.PLUGIN_BASE_REF);
} catch (error) {
  review = { versionReviews: [], errors: [error.message], violations: [error.message] };
}
const { versionReviews, errors, violations } = review;
if (process.env.GITHUB_OUTPUT) {
  appendFileSync(process.env.GITHUB_OUTPUT, `review=${JSON.stringify({ versionReviews, errors, violations })}\n`);
}
if (review.violations.length) {
  console.error(review.violations.join('\n'));
  process.exitCode = 1;
} else {
  console.log('Plugin version review passed.');
}
