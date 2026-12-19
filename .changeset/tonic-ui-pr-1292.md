---
"@tonic-ui/react": minor
"@tonic-ui/styled-system": minor
"@tonic-ui/utils": patch
"@tonic-ui/theme": major
---

feat(react): add `theme.token` and `theme.withColorMode()`, account for borders in spacing, and remove the default `borders["1.5"]` token

BREAKING CHANGE: Rename `_overlay.thinest` to `_overlay.thinnest` in theme overrides, style props, and CSS variable references. Apply the same spelling to `inverse`, `_fixed.dark`, and `_fixed.light`. The color values are unchanged. Default `borders` and `outlines` entries are now objects instead of CSS strings. Pass the key to the style prop instead of reading the old shorthand CSS variable. Custom string tokens still work. For half-pixel borders, use `token.size('1q').scale(0.5).css()`. For border keys 6 through 10, set `borderStyle: 'solid'` and the corresponding `borderWidth` (for example, `'6q'`).

feat(styled-system): expand border and outline tokens into longhands. Explicit longhands take precedence in the same style layer and breakpoint.
