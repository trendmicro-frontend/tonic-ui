import { attachDeprecatedThemeKeys, createBreakpoints, createContainerQueries } from '@tonic-ui/utils/internal';
import v2Colors from '../v2/colors';
import { createPrimitiveTokens } from './primitive';
import { createSemanticTokens } from './semantic';

// Keep flat keys for applications. Numeric v3 shades are not equivalent.
const flatColors = /** @type {Pick<typeof v2Colors, Extract<keyof typeof v2Colors, `${string}:${string}`>>} */ (
  Object.fromEntries(Object.entries(v2Colors).filter(([key]) => key.includes(':')))
);

/**
 * Create a v3 theme. Semantic colors take precedence over primitives.
 *
 * @param {'px'|'rem'} [unit='rem'] - Unit type for dimension tokens.
 */
const createPreset = (unit = 'rem') => {
  const primitiveTokens = createPrimitiveTokens(unit);
  const semanticTokens = createSemanticTokens(unit);
  const breakpoints = createBreakpoints({ values: primitiveTokens.breakpoints, unit: 'rem' });

  return {
    color: { ...flatColors, ...primitiveTokens.color, ...semanticTokens.color },
    border: { ...primitiveTokens.border },
    borderWidth: { ...primitiveTokens.borderWidth, ...semanticTokens.borderWidth },
    fontFamily: { ...primitiveTokens.fontFamily },
    fontSize: { ...primitiveTokens.fontSize },
    fontWeight: { ...primitiveTokens.fontWeight },
    radius: {
      /** @deprecated Use '50%' for the same shape or 'circular' for a pill. */
      circle: '50%',
      none: 0,
      ...primitiveTokens.radius,
    },
    breakpoints,
    containerQueries: createContainerQueries(breakpoints),
    lineHeight: { ...primitiveTokens.lineHeight },
    outline: { ...primitiveTokens.outline },
    outlineWidth: { ...primitiveTokens.outlineWidth, ...semanticTokens.outlineWidth },
    space: { ...primitiveTokens.space },
    size: { ...primitiveTokens.size },
    zIndex: { ...primitiveTokens.zIndex },
    shadow: { ...semanticTokens.shadow },
  };
};

/** @typedef {ReturnType<typeof createPreset>} Preset */
/** @typedef {'breakpoints' | 'containerQueries'} QueryKeys */
/**
 * @param {'px'|'rem'} [unit='rem']
 * @returns {Omit<Preset, QueryKeys> & Readonly<Pick<Preset, QueryKeys>> & import('@tonic-ui/utils/internal').DeprecatedThemeKeys<Preset>}
 */
const createTheme = (unit = 'rem') => {
  const theme = createPreset(unit);
  Object.defineProperties(theme, {
    breakpoints: { writable: false, configurable: false },
    containerQueries: { writable: false, configurable: false },
  });
  return attachDeprecatedThemeKeys(theme);
};

export default createTheme;

// Re-export primitive and semantic for direct access
export { createPrimitiveTokens } from './primitive';
export { createSemanticTokens } from './semantic';
