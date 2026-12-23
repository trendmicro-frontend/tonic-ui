import { validatePlugins } from './validate-plugins.mjs';
import { reviewPluginVersions } from './lib/validate-plugin-versions.mjs';

const root = process.cwd();
const base = process.env.PLUGIN_BASE_REF || 'origin/main';

function lintPlugins() {
  validatePlugins(root);
  if (process.env.PLUGIN_LINT_STATIC_ONLY === '1') return;

  let reviewResult;
  try {
    reviewResult = reviewPluginVersions(root, base);
  } catch (error) {
    console.warn(`Warning: cannot review plugin versions against ${base}: ${error.message}`);
    return;
  }
  const { versionReviews, errors } = reviewResult;
  for (const error of errors) console.warn(`Warning: ${error}`);
  for (const review of versionReviews) {
    if (!review.bumpRequired) continue;
    const { plugin, baseVersion, currentVersion, candidates } = review;
    console.warn(`Warning: ${plugin} needs a version bump (${base}: ${baseVersion}, current: ${currentVersion}).`);
    console.warn(`  Patch ${candidates.patch} | Minor ${candidates.minor} | Major ${candidates.major}`);
    console.warn(`  Review ${review.files.join(', ') || 'the manifest version'} for compatibility.`);
  }
}

try {
  lintPlugins();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
