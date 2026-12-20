---
"@tonic-ui/react": major
"@tonic-ui/theme": major
"@tonic-ui/styled-system": major
"@tonic-ui/utils": patch
---

feat(theme): use singular theme scales and expose semantic colors under public paths

BREAKING CHANGE: Rename CSS variables such as `--tonic-colors-text-primary-dark` to `--tonic-color-text-primary-dark`. Use `color.action` instead of `colors.actions` and update overrides to the published color paths. Plural scale inputs and reads are deprecated. The preset retains 92 flat colors and the deprecated `radius.circle` (50%). Replace `radius.none` with `0` and `shadow.none` with `none`. Deploy the updated styles and packages together.
