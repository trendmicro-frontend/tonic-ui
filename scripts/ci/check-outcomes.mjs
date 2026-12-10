const checks = [
  ['LINT_OUTCOME', 'Lint'],
  ['SCRIPTS_OUTCOME', 'Test scripts'],
  ['AI_OUTCOME', 'Validate AI tooling'],
  ['BROWSER_SETUP_OUTCOME', 'Install browser dependencies'],
  ['E2E_OUTCOME', 'Test browser integrations'],
  ['COVERAGE_OUTCOME', 'Upload coverage to Codecov'],
];

export function getCheckFailures(outcomes) {
  const failures = [];
  for (const [key, label] of checks) {
    const outcome = outcomes[key];
    if (outcome === 'success' || outcome === 'not-applicable') {
      continue;
    }
    failures.push({ label, outcome: ['failure', 'cancelled', 'skipped'].includes(outcome) ? outcome : 'unknown' });
  }
  return failures;
}
