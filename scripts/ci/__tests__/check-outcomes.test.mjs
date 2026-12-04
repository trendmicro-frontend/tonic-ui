import assert from 'node:assert/strict';
import test from 'node:test';
import { getCheckFailures } from '../check-outcomes.mjs';

const passing = {
  LINT_OUTCOME: 'success',
  SCRIPTS_OUTCOME: 'success',
  AI_OUTCOME: 'success',
  BROWSER_SETUP_OUTCOME: 'not-applicable',
  E2E_OUTCOME: 'not-applicable',
  COVERAGE_OUTCOME: 'success',
};

test('accepts successful and inapplicable checks', () => {
  assert.deepEqual(getCheckFailures(passing), []);
});

test('reports each failing check by its specific label', () => {
  const cases = [
    ['LINT_OUTCOME', 'Lint'],
    ['SCRIPTS_OUTCOME', 'Test scripts'],
    ['AI_OUTCOME', 'Validate AI tooling'],
    ['BROWSER_SETUP_OUTCOME', 'Install browser dependencies'],
    ['E2E_OUTCOME', 'Test browser integrations'],
    ['COVERAGE_OUTCOME', 'Upload coverage to Codecov'],
  ];
  for (const [key, label] of cases) {
    assert.deepEqual(getCheckFailures({ ...passing, [key]: 'failure' }), [{ label, outcome: 'failure' }]);
  }
});

test('preserves cancelled and skipped outcomes and treats missing or unrecognized values as unknown', () => {
  const withoutLint = { ...passing };
  delete withoutLint.LINT_OUTCOME;
  assert.deepEqual(getCheckFailures({ ...withoutLint, SCRIPTS_OUTCOME: 'cancelled', AI_OUTCOME: 'skipped', COVERAGE_OUTCOME: '' }), [
    { label: 'Lint', outcome: 'unknown' },
    { label: 'Test scripts', outcome: 'cancelled' },
    { label: 'Validate AI tooling', outcome: 'skipped' },
    { label: 'Upload coverage to Codecov', outcome: 'unknown' },
  ]);
  assert.deepEqual(getCheckFailures({ ...passing, LINT_OUTCOME: 'neutral' }), [{ label: 'Lint', outcome: 'unknown' }]);
});

test('returns failures in workflow check order', () => {
  assert.deepEqual(getCheckFailures({
    LINT_OUTCOME: 'failure',
    SCRIPTS_OUTCOME: 'failure',
    AI_OUTCOME: 'failure',
    BROWSER_SETUP_OUTCOME: 'failure',
    E2E_OUTCOME: 'failure',
    COVERAGE_OUTCOME: 'failure',
  }), [
    { label: 'Lint', outcome: 'failure' },
    { label: 'Test scripts', outcome: 'failure' },
    { label: 'Validate AI tooling', outcome: 'failure' },
    { label: 'Install browser dependencies', outcome: 'failure' },
    { label: 'Test browser integrations', outcome: 'failure' },
    { label: 'Upload coverage to Codecov', outcome: 'failure' },
  ]);
});
