import { isPlainObject } from '../assertion';
import { merge } from '../shared';

export const deprecatedThemeKeys = /** @type {const} */ ({
  colors: 'color',
  fonts: 'fontFamily',
  fontSizes: 'fontSize',
  fontWeights: 'fontWeight',
  lineHeights: 'lineHeight',
  sizes: 'size',
  borders: 'border',
  outlines: 'outline',
  shadows: 'shadow',
  radii: 'radius',
  zIndices: 'zIndex',
  letterSpacings: 'letterSpacing',
});

const aliasMarker = Symbol('themeAliases');
export const hasThemeAliases = theme => Object.prototype.hasOwnProperty.call(theme, aliasMarker);
const entries = Object.entries(deprecatedThemeKeys);
const warned = new Set();
const warnDeprecatedThemeKey = (key, canonical) => {
  if (process.env.NODE_ENV === 'development' && !warned.has(key)) {
    warned.add(key);
    console.warn(`[Tonic UI] The "${key}" theme key is deprecated. Use "${canonical}" instead.`);
  }
};

// Normalize one override at a time: only maps merge; arrays and other values replace.
export function normalizeThemeKeys(scales) {
  let normalized = scales;
  for (const [key, canonical] of entries) {
    if (!Object.prototype.propertyIsEnumerable.call(scales, key)) {
      continue;
    }
    warnDeprecatedThemeKey(key, canonical);
    if (normalized === scales) {
      normalized = { ...scales };
    }
    const legacy = normalized[key];
    delete normalized[key];
    if (!Object.prototype.hasOwnProperty.call(normalized, canonical)) {
      normalized[canonical] = legacy;
    } else {
      const current = normalized[canonical];
      if (current !== legacy && isPlainObject(legacy) && isPlainObject(current)) {
        normalized[canonical] = merge(legacy, current);
      }
    }
  }
  return normalized;
}

const aliases = entries.map(([key, canonical]) => [key, canonical, {
  configurable: true,
  enumerable: false,
  get() {
    warnDeprecatedThemeKey(key, canonical);
    return this[canonical];
  },
}]);

/**
 * @template {Record<string, unknown>} T
 * @param {T} theme
 * @returns {T & import('./theme-key-types').DeprecatedThemeKeys<T>}
 */
export function attachDeprecatedThemeKeys(theme) {
  Object.defineProperty(theme, aliasMarker, { value: true });
  for (const [key, canonical, descriptor] of aliases) {
    if (Object.prototype.hasOwnProperty.call(theme, canonical)) {
      Object.defineProperty(theme, key, descriptor);
    }
  }
  return theme;
}
