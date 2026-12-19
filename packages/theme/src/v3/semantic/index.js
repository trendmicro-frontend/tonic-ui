import { color } from './colors';
import { shadow } from './shadows';

// Export aggregated tokens
export { color, shadow };

// Semantic tokens provide contextual meaning to primitive tokens
// They support light/dark mode switching and are organized by usage context

/**
 * Create semantic theme object
 * Organize all semantic tokens by styled-system property categories
 *
 * @param {string} unit - Unit type (px, rem, em, etc.)
 */
export const createSemanticTokens = (unit) => {
  // Organize into styled-system property structure
  return {
    color,
    shadow,
  };
};
