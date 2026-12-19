# @tonic-ui/styled-system

## 3.0.0-alpha.2

### Minor Changes

- feat(react): add `theme.token` and `theme.withColorMode()`, account for borders in spacing, and remove the default `borders["1.5"]` token by [@cheton](https://github.com/cheton) in [#1292](https://github.com/trendmicro-frontend/tonic-ui/pull/1292)
  BREAKING CHANGE: Rename `_overlay.thinest` to `_overlay.thinnest` in theme overrides, style props, and CSS variable references. Apply the same spelling to `inverse`, `_fixed.dark`, and `_fixed.light`. The color values are unchanged. Default `borders` and `outlines` entries are now objects instead of CSS strings. Pass the key to the style prop instead of reading the old shorthand CSS variable. Custom string tokens still work. For half-pixel borders, use `token.size('1q').scale(0.5).css()`. For border keys 6 through 10, set `borderStyle: 'solid'` and the corresponding `borderWidth` (for example, `'6q'`).
  feat(styled-system): expand border and outline tokens into longhands. Explicit longhands take precedence in the same style layer and breakpoint.

### Patch Changes

- Updated dependencies [[`8985296`](https://github.com/trendmicro-frontend/tonic-ui/commit/89852965d72bb164310f01ad684c9ed57251d451)]
  - @tonic-ui/utils@3.0.0-alpha.2

## 3.0.0-alpha.1

### Patch Changes

- feat: prepare v3 prerelease by [@cheton](https://github.com/cheton) in [#1168](https://github.com/trendmicro-frontend/tonic-ui/pull/1168)
- Updated dependencies [[`1c1c109`](https://github.com/trendmicro-frontend/tonic-ui/commit/1c1c1092d4d60db97f5b25ec80ca80eadc856ac7)]
  - @tonic-ui/utils@3.0.0-alpha.1

## 3.0.0-alpha.0

### Major Changes

- Begin the Tonic UI v3 development line (3.0.0). First prerelease (alpha) on the `main` branch.

### Patch Changes

- Updated dependencies
  - @tonic-ui/utils@3.0.0-alpha.0

## 2.2.1

### Patch Changes

- feat(utils): add a lodash-compatible `get` function by [@cheton](https://github.com/cheton) in [#1057](https://github.com/trendmicro-frontend/tonic-ui/pull/1057)
- Updated dependencies [[`f4e783d`](https://github.com/trendmicro-frontend/tonic-ui/commit/f4e783dd3cac3db3111e876e94b497fc28fccf79)]
  - @tonic-ui/utils@2.2.0

## 2.2.0

### Minor Changes

- feat(styled-system): introduce `_has`, `_is`, and `_not` style props to support functional pseudo-class selectors by [@cheton](https://github.com/cheton) in [#972](https://github.com/trendmicro-frontend/tonic-ui/pull/972)

## 2.1.0

### Minor Changes

- feat: enhance support for the nested theme token structure by [@cheton](https://github.com/cheton) in [#958](https://github.com/trendmicro-frontend/tonic-ui/pull/958)

## 2.0.3

### Patch Changes

- chore: update package description by [@cheton](https://github.com/cheton) in [`16744b9`](https://github.com/trendmicro-frontend/tonic-ui/commit/16744b95e35f4b97371f1ad685553915dd2d43ad)

## 2.0.2

### Patch Changes

- fix(styled-system): specify unit for CSS custom property negation by [@cheton](https://github.com/cheton) in [#908](https://github.com/trendmicro-frontend/tonic-ui/pull/908)
