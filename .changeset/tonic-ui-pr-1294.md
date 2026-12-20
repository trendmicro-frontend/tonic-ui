---
"@tonic-ui/react": major
"@tonic-ui/react-base": patch
"@tonic-ui/theme": major
"@tonic-ui/styled-system": major
"@tonic-ui/utils": patch
---

feat(theme): use singular theme scales and expose semantic colors under public paths

BREAKING CHANGE: Rename CSS variables such as `--tonic-colors-text-primary-dark` to `--tonic-color-text-primary-dark` and `--tonic-color-border-_primary-selected` to `--tonic-color-border-interactive-primary-selected`. Deploy styles and packages together. Update direct reads and overrides to use `color.action`, `color.border.primary` for the decorative color, and `color.border.interactive.primary.selected` for a control state. Old semantic paths such as `border.decorative.primary`, `border._primary.selected`, and `border.primary.selected` still resolve in `theme.get()`, `theme.token.color()`, style props, `sx`, and token references, not as CSS aliases. Plural scale inputs and reads are deprecated. The v3 preset retains 92 flat colors and the deprecated `radius.circle` (50%). Rename `--tonic-radii-none` to `--tonic-radius-none`. The value of `radius.none` is numeric `0`. Use CSS `none` instead of `shadow.none`.
