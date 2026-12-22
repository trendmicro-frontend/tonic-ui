import { borderWidth } from './borderWidths';
import { color } from './colors';
import { outlineWidth } from './outlineWidths';
import { shadow } from './shadows';

// Export aggregated tokens
export { borderWidth, color, outlineWidth, shadow };

// Semantic tokens provide contextual meaning to primitive tokens
// They support light/dark mode switching and are organized by usage context

/**
 * Create semantic theme object
 * Organize all semantic tokens by styled-system property categories
 *
 * @param {'px'|'rem'} unit - Unit type for dimension tokens.
 */
export const createSemanticTokens = (unit) => {
  // Organize into styled-system property structure
  return {
    borderWidth: borderWidth[unit],
    color,
    outlineWidth: outlineWidth[unit],
    shadow,
  };
};
