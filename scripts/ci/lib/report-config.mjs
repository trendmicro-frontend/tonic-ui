import { renderVersionReviewSection } from '../../plugins/lib/plugin-version-report.mjs';

export const marker = '<!-- tonic-ui-ci-build-report -->';
const deployStep = 'Deploy to tonic-ui-previews';
export const renderPluginReview = (review) => renderVersionReviewSection(review);

// Each required step needs a successful API conclusion and, where recorded, a successful raw outcome.
export const requiredSteps = {
  'pr-changeset': [['Update changeset comment']],
  'pr-build': [['Build'], ['Prepare artifact', 'PREPARE_ARTIFACT_OUTCOME']],
  'pr-workspaces': [['Test workspaces']],
  'pr-lint': [['Lint']],
  'pr-tooling': [['Test scripts', 'SCRIPTS_OUTCOME'], ['Validate AI tooling', 'AI_OUTCOME']],
  'pr-e2e': [['Install browser dependencies', 'BROWSER_SETUP_OUTCOME'], ['Test browser integrations', 'E2E_OUTCOME']],
  'pr-coverage': [['Upload coverage to Codecov']],
  'pr-plugin-review': [['Plugin version review']],
  'pr-deploy': [[deployStep]],
};
