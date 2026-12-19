import { attachDeprecatedThemeKeys, createBreakpoints, createContainerQueries } from '@tonic-ui/utils/internal';
import { createPrimitiveTokens } from './primitive';
import { createSemanticTokens } from './semantic';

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
    color: { ...primitiveTokens.color, ...semanticTokens.color },
    border: { ...primitiveTokens.border },
    fontFamily: { ...primitiveTokens.fontFamily },
    fontSize: { ...primitiveTokens.fontSize },
    fontWeight: { ...primitiveTokens.fontWeight },
    radius: { ...primitiveTokens.radius },
    breakpoints,
    containerQueries: createContainerQueries(breakpoints),
    lineHeight: { ...primitiveTokens.lineHeight },
    outline: { ...primitiveTokens.outline },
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
