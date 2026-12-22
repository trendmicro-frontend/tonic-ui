/** @template {string} Name @typedef {import('./createBreakpoints').Breakpoints<Name>} Breakpoints */
/** @template {string} Name @typedef {import('./createBreakpoints').BreakpointOptions<Name>} BreakpointOptions */
/** @template {string} Name @typedef {import('./createContainerQueries').ContainerQueries<Name>} ContainerQueries */

/** @typedef {import('./theme-key-types').ThemeKeyMap} ThemeKeyMap */
/** @template {Record<string, unknown>} T @typedef {import('./theme-key-types').DeprecatedThemeKeys<T>} DeprecatedThemeKeys */

export { attachDeprecatedThemeKeys, hasThemeAliases, normalizeThemeKeys } from './themeKeys';
export { composeSx } from './composeSx';
export { createBreakpoints } from './createBreakpoints';
export { createContainerQueries } from './createContainerQueries';
export { isCSSLength } from './isCSSLength';
export { resolveColorPath } from './resolveColorPath';
export { resolveTheme } from './resolveTheme';
export { cssTokenKey, cssTokenPath } from './parsePath';
export { toCSSVariable } from './toCSSVariable';
