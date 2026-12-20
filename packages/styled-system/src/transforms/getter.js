import { resolveColorPath, toCSSVariable } from '@tonic-ui/utils/internal';
import { get, isNullish, isPlainObject } from '@tonic-ui/utils';

const getter = (scale, value, options) => {
  const path = options?.context?.scale === 'color' ? resolveColorPath(scale, value) : value;
  let result = get(scale, path);

  if (result === undefined) {
    return value; // fallback to value if result is undefined
  }
  if (result === null) {
    return null;
  }
  const isToken = isPlainObject(result);
  // Keep the original CSS value for paths that identify a group, not a token.
  if (typeof result === 'object' && (!isToken || (
    result._dark === undefined && result._light === undefined && result.main === undefined && result.value === undefined
  ))) {
    return value;
  }

  const theme = options?.props?.theme;

  // Priority 1: Check if `useCSSVariables` is enabled
  if (theme?.useCSSVariables) {
    const cssVariablePrefix = theme?.cssVariablePrefix;
    const cssVariables = theme?.cssVariables;
    const contextScale = options?.context?.scale;
    const cssVariable = toCSSVariable(
      // | contextScale | value                   |
      // | ------------ | ----------------------- |
      // | color        | 'text.normal.primary'   |
      // | space        | 0                       |
      [contextScale, Array.isArray(path) ? path.join('.') : String(value ?? '')].filter(Boolean).join('.'),
      { prefix: cssVariablePrefix, delimiter: '-' },
    ); // => '--tonic-color-text-normal-primary'

    const cssVariableValue = cssVariables?.[cssVariable]; // => '#578aef' or 'var(--tonic-color-gray-60-light)'

    if (cssVariableValue !== undefined) {
      // If cssVariableValue is already a CSS variable reference, return the CSS variable directly
      if (typeof cssVariableValue === 'string' && cssVariableValue.startsWith('var(--')) {
        return `var(${cssVariable})`;
      }
      // Otherwise, replace the value with the CSS variable reference
      // For _dark/_light objects, we need to extract the actual value first
      let actualValue = result;
      if (isToken && (result._dark !== undefined || result._light !== undefined)) {
        // In CSS Variables mode, we use the light value as reference for replacement
        actualValue = result._light ?? result._dark;
      } else if (isToken) {
        actualValue = result.value;
      }
      return String(actualValue ?? '').replaceAll(cssVariableValue, `var(${cssVariable})`);
    }
    // fallback to processing below
  }

  // Priority 2: Extract the `value` property or handle _dark/_light tokens
  //
  // Handle token objects (for non-CSS Variables mode):
  // - If either _dark or _light is defined, resolves using props.__colorMode (injected from ColorModeContext
  //   via Box wrapper), falling back to 'light' if not available.
  // - Otherwise, resolve `main` (which can reference a mode pair) or fall back to `value`.
  //
  // Example usage:
  // ```
  // <Box color="text.normal.primary" />
  // ```
  //
  // The `color` scale in the theme with color mode tokens:
  // ```js
  // {
  //   color: {
  //     text: {
  //       normal: {
  //         primary: {
  //           _dark: 'rgba(255, 255, 255, .92)',
  //           _light: 'rgba(0, 0, 0, .92)',
  //         },
  //       },
  //     },
  //   },
  // }
  // ```
  //
  // Or with the `main` property as the color-mode-neutral default and `_dark`/`_light` as overrides:
  // ```js
  // {
  //   color: {
  //     red: {
  //       600: {
  //         main: '#dd1128',  // default value — color mode is not a factor
  //         'L80': '#e02439',
  //         'D80': '#cf1025',
  //       },
  //     },
  //   },
  // }
  // ```
  //
  // Or with the `value` property as a fallback if `main` is not provided:
  // ```js
  // {
  //   color: {
  //     white: {
  //       primary: {
  //         value: 'rgba(255, 255, 255, .92)',
  //       },
  //     },
  //   },
  // }
  // ```
  // Resolver: extract the scalar value from a compatible object.
  // By this point the gate-keeper above has already confirmed at least one
  // recognized property is present, so this block will always produce a value.
  if (isToken) {
    if (result._dark === undefined && result._light === undefined) {
      if (result.main === undefined) {
        return result.value;
      }
      result = result.main;
      if (!isPlainObject(result)) {
        return result;
      }
    }
    if (result._dark !== undefined || result._light !== undefined) {
      // Resolve color mode: props.__colorMode (from ColorModeContext) or default to 'light'
      const colorMode = options?.props?.__colorMode ?? 'light';
      const preferred = colorMode === 'dark' ? result._dark : result._light;
      result = preferred === undefined
        ? (colorMode === 'dark' ? result._light : result._dark)
        : preferred;
    }
  }

  return result;
};

export default getter;
