const isRecord = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const isStringList = value => Array.isArray(value) && value.every(item => typeof item === 'string');

function isVersionReview(entry) {
  if (!isRecord(entry) || typeof entry.plugin !== 'string' || typeof entry.currentVersion !== 'string'
      || typeof entry.bumpRequired !== 'boolean' || !isStringList(entry.files)) {
    return false;
  }
  if (entry.baseVersion === null) {
    return entry.candidates === null && !entry.bumpRequired;
  }
  return typeof entry.baseVersion === 'string' && isRecord(entry.candidates)
    && ['patch', 'minor', 'major'].every(kind => typeof entry.candidates[kind] === 'string');
}

export function parsePluginReview(output) {
  if (!output) {
    return { versionReviews: [], violations: [], errors: ['The plugin version review output was unavailable.'] };
  }
  try {
    const review = JSON.parse(output);
    if (isRecord(review) && Array.isArray(review.versionReviews) && review.versionReviews.every(isVersionReview)
        && isStringList(review.errors) && isStringList(review.violations)) {
      return review;
    }
  } catch {
    // Keep reporting other CI failures when the review output cannot be parsed.
  }
  return { versionReviews: [], violations: [], errors: ['The plugin version review output could not be read.'] };
}
