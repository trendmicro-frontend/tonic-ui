import { isNullish } from '@tonic-ui/utils';
import { cssTokenKey, toCSSVariable } from '@tonic-ui/utils/internal';
import { ensureString } from 'ensure-type';

// Ignore quoted CSS text and double braces when checking for unresolved references.
const hasReference = value => /(?<!\{)\{[^{}]+\}(?!\})/.test(value.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, ''));
const isCSSVariableValue = value => !isNullish(value) && typeof value !== 'boolean' &&
  (typeof value !== 'string' || (value !== '' && (!value.includes('{') || !hasReference(value))));

// Keep mode metadata private and share it across provider views of the same variable map.
const bindings = new WeakMap();

let warnedCollisions;

const checkCollision = (sources, variable, path) => {
  warnedCollisions ??= new Set();
  const previous = sources.get(variable);
  if (previous === undefined) {
    sources.set(variable, path);
  } else if (previous !== path && !warnedCollisions.has(variable)) {
    warnedCollisions.add(variable);
    console.warn(`[Tonic UI] Theme tokens "${previous}" and "${path}" generate the same CSS variable "${variable}".`);
  }
};
export const getModeBindings = variables => bindings.get(variables);

/**
 * Recursively processes theme object and converts _dark/_light structure to variables
 */
const processColorModeTokens = (obj, path, context, source = '') => {
  const { prefix, modes, mainReferences, aliases } = context;
  const result = {};

  for (const [key, value] of Object.entries(obj)) {
    const segment = cssTokenKey(key);
    const currentPath = path ? `${path}.${segment}` : segment;

    const origin = context.sources && (key.includes('.')
      ? `${source}[${JSON.stringify(key)}]`
      : source ? `${source}.${key}` : key);

    // Direct references reuse their target. An interpolated main needs its own mode leaves.
    if (key === 'main') {
      const target = mainReferences?.get(obj);
      // Keep scalar fallbacks. A mode pair outside the CSS allowlist needs local leaves.
      if (typeof value !== 'object') {
        if (context.sources && isCSSVariableValue(value)) {
          checkCollision(context.sources, toCSSVariable(currentPath, { prefix }), origin);
        }
        result[currentPath] = value;
      }
      if (target && (typeof value !== 'object' || Object.prototype.hasOwnProperty.call(context.tokens, target.slice(0, target.indexOf('.'))))) {
        if (context.sources) {
          // A dotted key and a nested path can overwrite each other before bindMain.
          if (aliases.has(path)) {
            const previous = context.aliasOrigins.get(path);
            checkCollision(context.sources, toCSSVariable(path, { prefix }), previous);
            checkCollision(context.sources, toCSSVariable(currentPath, { prefix }), `${previous}.main`);
          }
          context.aliasOrigins.set(path, source);
        }
        aliases.set(path, target);
        continue;
      }
      if (value?._dark === undefined || value?._light === undefined) {
        continue;
      }
    }

    if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
      // Check if it's a _dark/_light structure (must have both _dark and _light properties)
      if (Object.prototype.hasOwnProperty.call(value, '_dark') && Object.prototype.hasOwnProperty.call(value, '_light')) {
        // Generate variables with -dark/-light suffixes
        result[`${currentPath}-dark`] = value._dark;
        result[`${currentPath}-light`] = value._light;
        if (context.sources) {
          for (const mode of ['dark', 'light']) {
            if (isCSSVariableValue(value[`_${mode}`])) {
              checkCollision(context.sources, toCSSVariable(`${currentPath}-${mode}`, { prefix }), `${origin}._${mode}`);
            }
          }
        }
        // Without both leaves, resolve the active mode in JS instead of emitting a dangling var().
        if (!isCSSVariableValue(value._dark) || !isCSSVariableValue(value._light)) {
          continue;
        }
        // Also generate base variable that defaults to light mode
        const baseVarName = toCSSVariable(`${currentPath}-light`, { prefix });
        result[currentPath] = `var(${baseVarName})`;
        modes[toCSSVariable(currentPath, { prefix })] = {
          light: baseVarName,
          dark: toCSSVariable(`${currentPath}-dark`, { prefix }),
        };
      } else if (Object.prototype.hasOwnProperty.call(value, 'main')) {
        // Primitive color object with a `main` default and lighten/darken variants.
        // Example input:  red.600 = { main: '#dd1128', lighten: { 80: '#e02439', ... }, darken: { 80: '#cf1025', ... } }
        // Generated vars: --tonic-color-red-600-main:       #dd1128
        //                 --tonic-color-red-600-lighten-80:  #e02439
        //                 --tonic-color-red-600-darken-80:   #cf1025
        //                 --tonic-color-red-600:             var(--tonic-color-red-600-main)  ← alias
        const nestedResults = processColorModeTokens(value, currentPath, context, origin);
        Object.assign(result, nestedResults);
        if (!isCSSVariableValue(nestedResults[`${currentPath}.main`])) {
          continue;
        }
        const mainVarName = toCSSVariable(`${currentPath}.main`, { prefix }); // --tonic-color-red-600: var(--tonic-color-red-600-main)
        result[currentPath] = `var(${mainVarName})`;
        if (modes[mainVarName]) {
          modes[toCSSVariable(currentPath, { prefix })] = { ...modes[mainVarName], alias: mainVarName };
        }
      } else {
        // Recursively process nested objects (not a complete _dark/_light structure)
        const nestedResults = processColorModeTokens(value, currentPath, context, origin);
        Object.assign(result, nestedResults);
      }
    } else {
      // Regular value, assign directly
      result[currentPath] = value;
    }
    if (context.sources && isCSSVariableValue(result[currentPath])) {
      checkCollision(context.sources, toCSSVariable(currentPath, { prefix }), origin);
    }
  }

  return result;
};

/**
 * Generates CSS variables from a theme object.
 *
 * @param {{ [key: string]: * }} theme - The theme object containing key-value pairs for the variables.
 * @param {{ prefix?: string, mainReferences?: WeakMap<object, string> }} [options] - Optional configuration for variable generation.
 * @param {string} [options.prefix] - A prefix to prepend to each generated CSS variable.
 *
 * @example
 * ```js
 * const theme = {
 *   color: {
 *     'blue:50': '#578aef',
 *   },
 * };
 * mapThemeToCSSVariables(theme, { prefix: 'tonic' });
 * // => {
 * //   '--tonic-color-blue_50': '#578aef'
 * // }
 * ```
 */
export const mapThemeToCSSVariables = (theme, options) => {
  const prefix = ensureString(options?.prefix);

  // Query helpers are not CSS variables.
  const tokens = Object.fromEntries(Object.entries(theme).filter(([key]) => key !== 'breakpoints' && key !== 'containerQueries'));
  const modes = {};
  const aliases = new Map();
  const sources = process.env.NODE_ENV === 'development' ? new Map() : undefined;
  const aliasOrigins = sources && new Map();
  const processedTokens = processColorModeTokens(tokens, '', {
    tokens, prefix, modes, aliases, sources, aliasOrigins, mainReferences: options?.mainReferences,
  });
  const cssVariables = {};

  for (const [name, value] of Object.entries(processedTokens)) {
    if (!name || !isCSSVariableValue(value)) {
      continue;
    }

    const variable = toCSSVariable(name, { prefix });
    cssVariables[variable] = value;
  }

  // Resolve references after all targets are available, regardless of definition order.
  const bindMain = (path, target) => {
    aliases.delete(path);
    const owner = target.replace(/\.main$/, '');
    if (aliases.has(owner)) {
      bindMain(owner, aliases.get(owner));
    }
    // Only paired mode leaves use the generated -light and -dark suffixes.
    const leaf = /^(.*)\._(light|dark)$/.exec(target);
    const modeVariable = leaf && modes[toCSSVariable(leaf[1], { prefix })]?.[leaf[2]];
    const ref = modeVariable ?? toCSSVariable(target, { prefix });
    if (cssVariables[ref] === undefined) {
      return;
    }
    const name = toCSSVariable(path, { prefix });
    const main = toCSSVariable(`${path}.main`, { prefix });
    if (sources) {
      const origin = aliasOrigins.get(path);
      checkCollision(sources, main, `${origin}.main`);
      checkCollision(sources, name, origin);
    }
    cssVariables[main] = `var(${ref})`;
    cssVariables[name] = `var(${main})`;
    if (modes[ref]) {
      modes[main] = { ...modes[ref], alias: ref };
      modes[name] = { ...modes[ref], alias: main };
    }
  };
  for (const [path, target] of aliases) {
    bindMain(path, target);
  }
  bindings.set(cssVariables, modes);
  return cssVariables;
};
