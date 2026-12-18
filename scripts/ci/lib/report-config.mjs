import { renderVersionReviewSection } from '../../plugins/lib/plugin-version-report.mjs';

export const marker = '<!-- tonic-ui-ci-build-report -->';
const deployStep = 'Deploy to tonic-ui-previews';
export const renderPluginReview = (review) => renderVersionReviewSection(review);

// Each required step needs a successful API conclusion and, where recorded, a successful raw outcome.
export const requiredSteps = {
  changeset: [['Update changeset comment']],
  'pr-build': [['Build'], ['Prepare artifact', 'PREPARE_ARTIFACT_OUTCOME']],
  workspaces: [['Test workspaces']],
  lint: [['Lint']],
  tooling: [['Test scripts', 'SCRIPTS_OUTCOME'], ['Validate AI tooling', 'AI_OUTCOME']],
  e2e: [['Install browser dependencies', 'BROWSER_SETUP_OUTCOME'], ['Test browser integrations', 'E2E_OUTCOME']],
  coverage: [['Upload coverage to Codecov']],
  'plugin-review': [['Plugin version review']],
  deploy: [[deployStep]],
};
