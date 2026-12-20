import { attachDeprecatedThemeKeys, hasThemeAliases, normalizeThemeKeys } from '@tonic-ui/utils/internal';

const normalizeStyleTheme = (theme, withAliases = false) => {
  if (!theme || hasThemeAliases(theme)) {
    return theme;
  }

  const normalized = normalizeThemeKeys(theme);
  if (!withAliases) {
    return normalized;
  }
  // Only attach callback aliases to an object we own.
  return attachDeprecatedThemeKeys(normalized === theme ? { ...theme } : normalized);
};

export default normalizeStyleTheme;
