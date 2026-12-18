// Build and plugin review have dedicated sections in the report.
const checks = ['workspace', 'tooling', 'browser', 'lint', 'coverage', 'changeset', 'deploy'];

export function getJobFailures(results, deployRequired) {
  const failures = [];
  for (const name of checks) {
    const outcome = results[name]?.result;
    if (outcome === 'success' || (name === 'deploy' && !deployRequired && outcome === 'skipped')) continue;
    failures.push({ name, outcome: outcome || 'unknown' });
  }
  return failures;
}
