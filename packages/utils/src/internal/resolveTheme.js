import { isPlainObject } from '../assertion';
import { get } from '../shared';
import parsePath from './parsePath';
import { resolveColorPath } from './resolveColorPath';
import { attachDeprecatedThemeKeys, deprecatedThemeKeys, normalizeThemeKeys } from './themeKeys';

/**
 * Resolve token references in any value.
 *
 * Handles single references (`{red.600}`), cross-domain references
 * (`{color.red.600}`), inline references in strings
 * (`color-mix(in srgb, {color.red.600} 24%, transparent)`), and
 * `_dark`/`_light` mode pairs — preserving the pair structure while
 * resolving the references inside.
 *
 * When a reference resolves to a plain object with a `main` property
 * (e.g. a primitive color like `{ main: '#dd1128', lighten: { ... } }`),
 * the `main` value is extracted automatically so that string references
 * always resolve to a scalar.
 *
 * @param {any} value - Value that may contain token references like {red.600}
 * @param {Object} allTokens - Complete token object for reference resolution
 * @param {string} [currentDomain=''] - Current domain being processed (e.g., 'color', 'space')
 * @param {WeakMap<object, string>} [mainReferences] - Direct main targets keyed by resolved parent.
 * @returns {any} - Value with resolved references
 */
function resolveTokenReferences(value, allTokens, currentDomain = '', mainReferences) {
  // First try the current domain for performance, fallback to global scope for cross-domain references
  const domainTheme = allTokens[currentDomain];
  const globalTheme = allTokens;

  // Recursive resolution function
  const resolveValue = (value, visited = new Set(), mainOwner) => {
    if (typeof value === 'string' && /^\{[^{}]+\}$/.test(value)) {
      const tokenPath = value.slice(1, -1);

      if (visited.has(tokenPath)) {
        return value;
      }

      visited.add(tokenPath);

      // Local keys take precedence over global namespaces, including literal dotted keys.
      const localPath = currentDomain === 'color' ? resolveColorPath(domainTheme, tokenPath) : tokenPath;
      let resolvedValue = get(domainTheme, localPath);
      const local = resolvedValue !== undefined;
      let path = Array.isArray(localPath) ? localPath.join('.') : tokenPath;
      if (!local && Object.prototype.hasOwnProperty.call(globalTheme, tokenPath)) {
        resolvedValue = globalTheme[tokenPath];
      } else if (!local) {
        const globalPath = resolveColorPath(globalTheme.color, tokenPath, true);
        const parts = Array.isArray(globalPath) ? globalPath : parsePath(tokenPath);
        if (Object.prototype.hasOwnProperty.call(deprecatedThemeKeys, parts[0])) {
          parts[0] = deprecatedThemeKeys[parts[0]];
        }
        resolvedValue = get(globalTheme, parts);
        if (mainOwner && mainReferences) {
          path = parts.join('.');
        }
      }

      if (resolvedValue !== undefined) {
        let finalValue = resolveValue(resolvedValue, visited);

        // If the reference resolved to a primitive color object with a `main` default value
        // (e.g. {red.600} → { main: '#dd1128', L80: '#e02439', ... }), extract the main
        // value so that string references always resolve to a scalar color string.
        if (isPlainObject(finalValue)) {
          finalValue = finalValue.main ?? finalValue;
        }

        if (mainOwner && mainReferences && finalValue !== undefined && finalValue !== value) {
          // Match get(): a literal key takes precedence over bracket notation.
          if (local && path.includes('[') && !Object.prototype.hasOwnProperty.call(domainTheme, path)) {
            path = parsePath(path).join('.');
          }
          mainReferences.set(mainOwner, local ? `${currentDomain}.${path}` : path);
        }

        // Remove from visited only after complete resolution
        visited.delete(tokenPath);

        return finalValue;
      }

      // Remove from visited if resolution failed
      visited.delete(tokenPath);
      return value;
    }

    // Replace only the matched occurrence, leaving double braces such as {{foo}} intact.
    if (typeof value === 'string' && value.includes('{')) {
      return value.replace(/(?<!\{)\{[^{}]+\}(?!\})/g, match => resolveValue(match, visited));
    }

    if (isPlainObject(value)) {
      // Handle _dark/_light objects: resolve the token references inside them but preserve the structure
      if (value._dark !== undefined || value._light !== undefined) {
        const resolved = {};
        for (const [key, val] of Object.entries(value)) {
          // Resolve token references inside _dark/_light values
          const resolvedVal = resolveValue(val, visited);

          // Special handling: if we're resolving a reference that returns another _dark/_light object,
          // extract the appropriate value for the current key instead of creating nested structure
          if (isPlainObject(resolvedVal) &&
            (resolvedVal._dark !== undefined || resolvedVal._light !== undefined)) {
            resolved[key] = resolvedVal[key] !== undefined ? resolvedVal[key] : resolvedVal._dark || resolvedVal._light;
          } else {
            resolved[key] = resolvedVal;
          }
        }
        return resolved;
      }

      // Process other objects recursively
      const resolved = {};
      for (const [key, val] of Object.entries(value)) {
        resolved[key] = resolveValue(val, visited, key === 'main' ? resolved : undefined);
      }
      return resolved;
    }

    return value;
  };

  return resolveValue(value);
}

/**
 * Resolves `_dark`/`_light` tokens in a theme based on the current color mode,
 * then attaches a `get(path, defaultValue)` helper for convenient token access.
 */
function applyColorMode(theme, colorMode) {
  function resolveTokenValue(value) {
    // Only descend into plain objects. Non-plain objects (DOM nodes, React refs,
    // class instances) may be present in the theme (e.g. `containerRef` in a
    // component's `defaultProps`) and can hold circular references, which would
    // otherwise cause infinite recursion. They are leaves and returned as-is.
    if (isPlainObject(value)) {
      if (value._dark !== undefined || value._light !== undefined) {
        const selectedValue = colorMode === 'dark' ? value._dark : value._light;
        if (selectedValue !== undefined) {
          return resolveTokenValue(selectedValue);
        }
        const fallbackValue = value._light !== undefined ? value._light : value._dark;
        return fallbackValue !== undefined ? resolveTokenValue(fallbackValue) : value;
      }
      const resolved = {};
      for (const [key, val] of Object.entries(value)) {
        resolved[key] = resolveTokenValue(val);
      }
      return resolved;
    }
    return value;
  }

  const colorModeTheme = resolveTokenValue(theme);

  Object.defineProperty(colorModeTheme, 'get', {
    /**
     * Retrieves a value from the theme by path, automatically extracting `main`
     * from nested primitive color objects (e.g. `red.600` → `{ main: '#dd1128', ... }` → `'#dd1128'`).
     *
     * @param {string} path - Dot-separated path to the theme value (e.g. 'color.red.600', 'size.4x').
     * @param {any} [defaultValue] - Fallback value if the path is not found.
     * @returns {any} The resolved theme value.
     */
    value: (path, defaultValue) => {
      const lookup = Object.prototype.hasOwnProperty.call(colorModeTheme, path)
        ? path
        : resolveColorPath(colorModeTheme.color, path, true);
      let value = get(colorModeTheme, lookup, defaultValue);
      if (isPlainObject(value) && value.main !== undefined) {
        value = value.main;
      }
      return value;
    },
    enumerable: false,
  });

  return attachDeprecatedThemeKeys(colorModeTheme);
}

/**
 * @typedef {Object} ColorModeTheme
 * @property {function(string, any=): any} get - Retrieves a value by path, extracting `main` from primitive color objects.
 */

/**
 * @typedef {Object} ResolvedTheme
 * @property {function('light'|'dark'=): ColorModeTheme} toColorMode - Returns the theme resolved for the given color mode.
 */

/**
 * Resolves all `{...}` token references in a theme object and attaches a
 * `toColorMode(colorMode)` method for resolving `_dark`/`_light` tokens on demand.
 *
 * @param {Record<string, unknown>} theme - The theme object to resolve.
 * @param {WeakMap<object, string>} [mainReferences] - Preserve direct main references for CSS generation.
 * @returns {ResolvedTheme} - A new theme object with all token references resolved.
 */
export function resolveTheme(theme, mainReferences) {
  theme = normalizeThemeKeys(theme);
  const resolved = {};
  for (const domain of Object.keys(theme)) {
    resolved[domain] = resolveTokenReferences(theme[domain], theme, domain, mainReferences);
  }

  // Pre-build both color-mode variants so toColorMode() is only a cache lookup.
  // Each variant uses a Proxy to delegate missing properties back to the base theme,
  // including properties added later by createTheme(), such as `cssVariables`,
  // `cssVariablePrefix`, and `rootSelector`.
  // A Proxy is used instead of a prototype link so the variant remains a plain object,
  // preserving the `isPlainObject` checks used by `get()` and styled-system.
  const proxyVariant = (variant) => new Proxy(variant, {
    get(target, key, receiver) {
      return Reflect.has(target, key) ? Reflect.get(target, key, receiver) : resolved[key];
    },
  });
  const colorModeCache = {
    light: proxyVariant(applyColorMode(resolved, 'light')),
    dark: proxyVariant(applyColorMode(resolved, 'dark')),
  };

  Object.defineProperty(resolved, 'toColorMode', {
    value: (colorMode = 'light') => colorModeCache[colorMode],
    enumerable: true, // Must be enumerable to remain accessible in `useTheme()` after theme propagation.
  });

  return attachDeprecatedThemeKeys(resolved);
}
