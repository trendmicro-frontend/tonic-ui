import createV3Theme from './v3';

/**
 * Create a v3 preset from primitive and semantic tokens.
 *
 * Usage:
 * - createTheme('rem')  -> Returns v3 theme (rem units)
 * - createTheme('px')   -> Returns v3 theme (px units)
 *
 * @returns {ReturnType<typeof createV3Theme>}
 * @param {'px'|'rem'} [unit='rem'] - Unit type for dimension tokens.
 */
const createTheme = (unit = 'rem') => createV3Theme(unit);

/** @type {ReturnType<typeof createTheme>} */
export const defaultTheme = createTheme('rem');

export default createTheme;
