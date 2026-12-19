# @tonic-ui/theme

## 3.0.0-alpha.2

### Major Changes

- feat(react): add `theme.token` and `theme.withColorMode()`, account for borders in spacing, and remove the default `borders["1.5"]` token by [@cheton](https://github.com/cheton) in [#1292](https://github.com/trendmicro-frontend/tonic-ui/pull/1292)
  BREAKING CHANGE: Rename `_overlay.thinest` to `_overlay.thinnest` in theme overrides, style props, and CSS variable references. Apply the same spelling to `inverse`, `_fixed.dark`, and `_fixed.light`. The color values are unchanged. Default `borders` and `outlines` entries are now objects instead of CSS strings. Pass the key to the style prop instead of reading the old shorthand CSS variable. Custom string tokens still work. For half-pixel borders, use `token.size('1q').scale(0.5).css()`. For border keys 6 through 10, set `borderStyle: 'solid'` and the corresponding `borderWidth` (for example, `'6q'`).
  feat(styled-system): expand border and outline tokens into longhands. Explicit longhands take precedence in the same style layer and breakpoint.

### Patch Changes

- Updated dependencies [[`8985296`](https://github.com/trendmicro-frontend/tonic-ui/commit/89852965d72bb164310f01ad684c9ed57251d451)]
  - @tonic-ui/utils@3.0.0-alpha.2

## 3.0.0-alpha.1

### Patch Changes

- feat: prepare v3 prerelease by [@cheton](https://github.com/cheton) in [#1168](https://github.com/trendmicro-frontend/tonic-ui/pull/1168)

## 3.0.0-alpha.0

### Major Changes

- Begin the Tonic UI v3 development line (3.0.0). First prerelease (alpha) on the `main` branch.

## 2.0.1

### Patch Changes

- chore: update package description by [@cheton](https://github.com/cheton) in [`16744b9`](https://github.com/trendmicro-frontend/tonic-ui/commit/16744b95e35f4b97371f1ad685553915dd2d43ad)
