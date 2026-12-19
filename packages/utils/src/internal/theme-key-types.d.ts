export type ThemeKeyMap = typeof import('./themeKeys').deprecatedThemeKeys;

export type DeprecatedThemeKeys<T extends Record<string, unknown>> = {
  /** @deprecated Use color instead. */
  readonly colors: T['color'];
  /** @deprecated Use fontFamily instead. */
  readonly fonts: T['fontFamily'];
  /** @deprecated Use fontSize instead. */
  readonly fontSizes: T['fontSize'];
  /** @deprecated Use fontWeight instead. */
  readonly fontWeights: T['fontWeight'];
  /** @deprecated Use lineHeight instead. */
  readonly lineHeights: T['lineHeight'];
  /** @deprecated Use size instead. */
  readonly sizes: T['size'];
  /** @deprecated Use border instead. */
  readonly borders: T['border'];
  /** @deprecated Use outline instead. */
  readonly outlines: T['outline'];
  /** @deprecated Use shadow instead. */
  readonly shadows: T['shadow'];
  /** @deprecated Use radius instead. */
  readonly radii: T['radius'];
  /** @deprecated Use zIndex instead. */
  readonly zIndices: T['zIndex'];
  /** @deprecated Use letterSpacing instead. */
  readonly letterSpacings?: 'letterSpacing' extends keyof T ? T['letterSpacing'] : never;
};
