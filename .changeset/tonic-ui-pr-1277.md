---
"@tonic-ui/react": minor
---

feat(react/badge): add the `content` prop and deprecate `badgeContent` and `isInvisible`

Use `content` instead of `badgeContent`. To hide a solid badge, set `content` to `null`. To hide a dot, use `sx={{ display: 'none' }}`.
