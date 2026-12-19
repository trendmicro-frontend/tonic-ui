# @tonic-ui/utils

## 3.0.0-alpha.2

### Patch Changes

- feat(react): add `theme.token` and `theme.withColorMode()`, account for borders in spacing, and remove the default `borders["1.5"]` token by [@cheton](https://github.com/cheton) in [#1292](https://github.com/trendmicro-frontend/tonic-ui/pull/1292)
  BREAKING CHANGE: Rename `_overlay.thinest` to `_overlay.thinnest` in theme overrides, style props, and CSS variable references. Apply the same spelling to `inverse`, `_fixed.dark`, and `_fixed.light`. The color values are unchanged. Default `borders` and `outlines` entries are now objects instead of CSS strings. Pass the key to the style prop instead of reading the old shorthand CSS variable. Custom string tokens still work. For half-pixel borders, use `token.size('1q').scale(0.5).css()`. For border keys 6 through 10, set `borderStyle: 'solid'` and the corresponding `borderWidth` (for example, `'6q'`).
  feat(styled-system): expand border and outline tokens into longhands. Explicit longhands take precedence in the same style layer and breakpoint.

## 3.0.0-alpha.1

### Patch Changes

- feat: prepare v3 prerelease by [@cheton](https://github.com/cheton) in [#1168](https://github.com/trendmicro-frontend/tonic-ui/pull/1168)

## 3.0.0-alpha.0

### Major Changes

- Begin the Tonic UI v3 development line (3.0.0). First prerelease (alpha) on the `main` branch.

## 2.3.0

### Minor Changes

- feat(utils): skip deprecation and removed prop warnings in production by [@cheton](https://github.com/cheton) in [`d242a7e`](https://github.com/trendmicro-frontend/tonic-ui/commit/d242a7e7d0dcd9b4a5dea05b758420fb3b529f6f)

## 2.2.0

### Minor Changes

- feat(utils): add a lodash-compatible `get` function by [@cheton](https://github.com/cheton) in [#1057](https://github.com/trendmicro-frontend/tonic-ui/pull/1057)

## 2.1.1

### Patch Changes

- chore: update package description by [@cheton](https://github.com/cheton) in [`16744b9`](https://github.com/trendmicro-frontend/tonic-ui/commit/16744b95e35f4b97371f1ad685553915dd2d43ad)

## 2.1.0

### Minor Changes

- feat(utils): add `merge` and `isPlainObject` by [@cheton](https://github.com/cheton) in [#946](https://github.com/trendmicro-frontend/tonic-ui/pull/946)

## 2.0.1

### Patch Changes

- refactor(util/dom-query): handle invalid element input in `getAllFocusable` by [@cheton](https://github.com/cheton) in [#909](https://github.com/trendmicro-frontend/tonic-ui/pull/909)
