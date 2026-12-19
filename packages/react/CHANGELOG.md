# @tonic-ui/react

## 3.0.0-alpha.6

### Minor Changes

- feat(react/badge): add the `content` prop and deprecate `badgeContent` and `isInvisible` by [@cheton](https://github.com/cheton) in [#1277](https://github.com/trendmicro-frontend/tonic-ui/pull/1277)
  Use `content` instead of `badgeContent`. To hide a solid badge, set `content` to `null`. To hide a dot, use `sx={{ display: 'none' }}`.

- feat(react): add `theme.token` and `theme.withColorMode()`, account for borders in spacing, and remove the default `borders["1.5"]` token by [@cheton](https://github.com/cheton) in [#1292](https://github.com/trendmicro-frontend/tonic-ui/pull/1292)
  BREAKING CHANGE: Rename `_overlay.thinest` to `_overlay.thinnest` in theme overrides, style props, and CSS variable references. Apply the same spelling to `inverse`, `_fixed.dark`, and `_fixed.light`. The color values are unchanged. Default `borders` and `outlines` entries are now objects instead of CSS strings. Pass the key to the style prop instead of reading the old shorthand CSS variable. Custom string tokens still work. For half-pixel borders, use `token.size('1q').scale(0.5).css()`. For border keys 6 through 10, set `borderStyle: 'solid'` and the corresponding `borderWidth` (for example, `'6q'`).
  feat(styled-system): expand border and outline tokens into longhands. Explicit longhands take precedence in the same style layer and breakpoint.

### Patch Changes

- chore(deps): use the current workspace versions of React Hooks and Utils as the minimum versions in published caret ranges by [@cheton](https://github.com/cheton) in [#1284](https://github.com/trendmicro-frontend/tonic-ui/pull/1284)
- Updated dependencies [[`a75b280`](https://github.com/trendmicro-frontend/tonic-ui/commit/a75b28048b16b27bfa24fccd72539ea0053598bb), [`8985296`](https://github.com/trendmicro-frontend/tonic-ui/commit/89852965d72bb164310f01ad684c9ed57251d451)]
  - @tonic-ui/react-hooks@3.0.0-alpha.3
  - @tonic-ui/styled-system@3.0.0-alpha.2
  - @tonic-ui/utils@3.0.0-alpha.2
  - @tonic-ui/theme@3.0.0-alpha.2

## 3.0.0-alpha.5

### Patch Changes

- fix(react/menu): forward `MenuButton` ref to the button element by [@cheton](https://github.com/cheton) in [#1273](https://github.com/trendmicro-frontend/tonic-ui/pull/1273)

## 3.0.0-alpha.4

### Minor Changes

- feat(react/link): add `InternalLink` and `ExternalLink` components by [@cheton](https://github.com/cheton) in [#1237](https://github.com/trendmicro-frontend/tonic-ui/pull/1237)

### Patch Changes

- chore(react): apply the `@tonic-ui/eslint-plugin` sx-first rules to test files by [@cheton](https://github.com/cheton) in [#1242](https://github.com/trendmicro-frontend/tonic-ui/pull/1242)

## 3.0.0-alpha.3

### Patch Changes

- fix(react): import `react-focus-lock` normally, not via the `dist/cjs` deep path by [@cheton](https://github.com/cheton) in [#1232](https://github.com/trendmicro-frontend/tonic-ui/pull/1232)

## 3.0.0-alpha.2

### Minor Changes

- feat: sync the `__sx` base-styling model and `style-props-to-sx` codemod from Tonic One by [@cheton](https://github.com/cheton) in [#1213](https://github.com/trendmicro-frontend/tonic-ui/pull/1213)
  Components now author their base styling through the internal `__sx` channel, so a
  component's own base styling structurally loses to a consumer override regardless of
  which CSS property either touches. `useSlot` composes an incoming `__sx` via `composeSx`
  instead of letting `slotProps.__sx` replace the base.
  `Scrollbar` gains a `slots`/`slotProps` API for `root`, `scrollView`, `horizontalTrack`,
  `verticalTrack`, `horizontalThumb`, and `verticalThumb`; `scrollViewProps` and
  `scrollViewRef` are deprecated in favor of `slotProps.scrollView` and
  `slotProps.scrollView.ref`. `-webkit-overflow-scrolling: touch` is now emitted correctly.
  The `style-props-to-sx` codemod resolves wrappers declared in the same file as their
  usage, warns on wrappers it cannot resolve, skips DOM intrinsics, and no longer
  whole-component exempts the layout primitives (a tooling change only).

- feat(react): add a standalone ESM build by [@cheton](https://github.com/cheton) in [#1214](https://github.com/trendmicro-frontend/tonic-ui/pull/1214)
  Provides a full bundle at `dist/standalone/index.js` and a minified, ES2022 bundle at `dist/standalone/index.min.js` in `@tonic-ui/react` for browser and CDN use. Both bundle non-peer dependencies while keeping React, React DOM, and Emotion external, so applications can share these dependencies through an import map.

### Patch Changes

- fix(react/popper): stabilize modifiers across Popper-based overlays by [@cheton](https://github.com/cheton) in [#1210](https://github.com/trendmicro-frontend/tonic-ui/pull/1210)
  `AutocompleteList`, `DatePickerContent`, `MenuContent`, `SubmenuContent`,
  `PopoverContent`, and `TooltipContent` now preserve their merged Popper
  modifier arrays while both the component defaults and consumer-supplied
  modifiers remain unchanged. Custom Popper slots therefore receive stable
  modifier references during unrelated parent renders.
  `Popper` also retains a structural fallback for direct consumers and inline
  modifier arrays. Fresh arrays and plain objects with equal values reuse the
  previous modifier source, while real changes to values, order, functions, DOM
  nodes, and class instances still recreate the Popper instance as required.
  Together, these layers provide a consistent modifier-stability contract across
  Dropdown, Menu, Submenu, Autocomplete, DatePicker, Popover, Tooltip, and
  OverflowTooltip without changing their placement, portal, transition, or
  modifier policies.

- fix: align `Menu` and `Popover` outside-click dismissal by [@cheton](https://github.com/cheton) in [#1227](https://github.com/trendmicro-frontend/tonic-ui/pull/1227)
  Deprecate `closeOnBlur` on `Menu` and `Popover`: the prop is still accepted and emits a development-only warning once per component instance, but it no longer controls dismissal. Set `closeOnInteractOutside` (default `true`) instead. `onInteractOutside(event)` receives outside clicks while the overlay is open, even when automatic dismissal is disabled; call `event.preventDefault()` to keep it open for that click.
  Outside-click detection uses `useClickOutside` with native `click` events in the document capture phase, matching `Drawer` and `Modal`. Clicks outside the toggle and content dismiss the overlay even when focus does not move, including across `ModalContent` and `DrawerContent` propagation boundaries. Automatic closing is deferred to a later task until the target and bubbling click handlers finish, so a portalled target can complete its action before `onClose` unmounts its subtree; unmounting the overlay cancels a pending close. Portalled `DatePicker` calendar clicks count as internal.
  `useClickOutside` gains a `capture` option, checks the event's composed path so clicks inside an open shadow root count as internal, and refreshes owner-document subscriptions after every render without falling back to the parent document for unattached refs.
  `ResizeHandle` reads touch coordinates from the native `TouchList`, which is array-like rather than an array, including the released touch on `touchend` through `changedTouches`, so `onResizeStart`, `onResize`, and `onResizeEnd` no longer receive `undefined` from native touch events.
  Initialize `Scrollbar` measurement callbacks before the callback that depends on them, avoiding a first-render `ReferenceError` in native ES module builds.
  Expand Chromium E2E coverage against the current React sources in both development and production. Cover outside-dismissal cancellation and callback ordering, portalled target actions before parent unmount, iframe and Shadow DOM boundaries, listener cleanup, and native touch input.
  Move layout- and browser-dependent contracts from mocked unit tests to real-browser scenarios for positioning, component sizing, overflow, scrolling, observers, transitions, color preferences, and resizing. Organize suites under each workspace's `test/e2e/` and consolidate execution through `yarn test:e2e`, with shared configuration and native Playwright tag filtering while retaining reference-application and docs-integration coverage.
- Updated dependencies [[`ec5f4b0`](https://github.com/trendmicro-frontend/tonic-ui/commit/ec5f4b0ab97ff9c2d3f0d0359e903c57916c4df2)]
  - @tonic-ui/react-hooks@3.0.0-alpha.2

## 3.0.0-alpha.1

### Minor Changes

- feat(autocomplete): migrate `AutocompleteList` to `slots` / `slotProps` by [@cheton](https://github.com/cheton) in [#1206](https://github.com/trendmicro-frontend/tonic-ui/pull/1206)
  `AutocompleteList` now follows the library-wide slots convention: `slots.popper` /
  `slots.transition` swap the Popper / transition components, and `slotProps.popper` /
  `slotProps.transition` forward props to them. The legacy `PopperComponent`, `PopperProps`,
  `TransitionComponent`, and `TransitionProps` props are deprecated (still work; dev-only
  deprecation warning). `<Autocomplete>` forwards non-`content` `slotProps` keys and `slots`
  down to the list; nested `slots` / `slotProps` keys inside `slotProps.content` are dropped
  (dev-only warning).

- feat(react): add `Dropdown`, `DropdownButton`, `DropdownChip`, and `DropdownToggle` components by [@cheton](https://github.com/cheton) in [#1206](https://github.com/trendmicro-frontend/tonic-ui/pull/1206)

### Patch Changes

- feat: prepare v3 prerelease by [@cheton](https://github.com/cheton) in [#1168](https://github.com/trendmicro-frontend/tonic-ui/pull/1168)

- fix(react/tag): fix regression for custom tag colors on hover by [@cheton](https://github.com/cheton) in [`f23b592`](https://github.com/trendmicro-frontend/tonic-ui/commit/f23b5922625e1fb4862a387b196001f9bf141bb2)

- fix(react/button): align `secondary` variant hover/active border color with Figma spec by [@cheton](https://github.com/cheton) in [#1204](https://github.com/trendmicro-frontend/tonic-ui/pull/1204)
  `Button`'s `secondary` variant no longer switches `border-color` to `border._primary.hovered`/`border._primary.active` (blue) on hover/active — per the Figma spec, the border stays `border._primary.enabled` across normal, hover, and active states, with only the background color changing.

- fix(react/popper): update the popper position after its content resizes by [@cheton](https://github.com/cheton) in [#1207](https://github.com/trendmicro-frontend/tonic-ui/pull/1207)
  - `Popper` re-runs its update cycle when the popper element changes size, so a `flip`-enabled overlay flips on the first open instead of waiting for a scroll. The `observePopperResize` modifier declares `phase: 'read'`; without a `phase`, popper.js's `orderModifiers` discarded it before its effect could install, so the observer never ran.
  - `Popper`'s render function also receives `computedPlacement`, the placement Popper.js actually used. The `placement` prop and the render-prop `placement` keep meaning the preferred placement.
  - `Popover` and `Tooltip` use `computedPlacement`, so they grow from the edge that faces the trigger.
  - `Popper` no longer recreates its instance when Popper.js reports a different placement, and it now destroys the instance when the popper element is detached while the component stays mounted.
  - Changing the environment provider's `value` re-installs the resize observer. Theme and color-mode updates preserve the popper instance when the environment `value` and other Popper inputs stay unchanged.
- Updated dependencies [[`1c1c109`](https://github.com/trendmicro-frontend/tonic-ui/commit/1c1c1092d4d60db97f5b25ec80ca80eadc856ac7), [`cd71567`](https://github.com/trendmicro-frontend/tonic-ui/commit/cd715671457be4325e34649f02c84bd47d90d9f8)]
  - @tonic-ui/react-base@3.0.0-alpha.1
  - @tonic-ui/react-hooks@3.0.0-alpha.1
  - @tonic-ui/react-icons@3.0.0-alpha.1
  - @tonic-ui/styled-system@3.0.0-alpha.1
  - @tonic-ui/theme@3.0.0-alpha.1
  - @tonic-ui/utils@3.0.0-alpha.1

## 3.0.0-alpha.0

### Major Changes

- Begin the Tonic UI v3 development line (3.0.0). First prerelease (alpha) on the `main` branch.

### Patch Changes

- Updated dependencies
  - @tonic-ui/react-base@3.0.0-alpha.0
  - @tonic-ui/styled-system@3.0.0-alpha.0
  - @tonic-ui/theme@3.0.0-alpha.0
  - @tonic-ui/utils@3.0.0-alpha.0
  - @tonic-ui/react-hooks@3.0.0-alpha.0
  - @tonic-ui/react-icons@3.0.0-alpha.0

## 2.15.0

### Minor Changes

- feat: add `List` and `ListItem` components by [@cheton](https://github.com/cheton) in [#1160](https://github.com/trendmicro-frontend/tonic-ui/pull/1160)

- feat(react): Add `ButtonBox` component by [@cheton](https://github.com/cheton) in [#1161](https://github.com/trendmicro-frontend/tonic-ui/pull/1161)

- feat: add `EnvironmentProvider` to support non-standard DOM environments by [@cheton](https://github.com/cheton) in [#1088](https://github.com/trendmicro-frontend/tonic-ui/pull/1088)

### Patch Changes

- chore(react): upgrade `date-fns` from v2 to v4 by [@cheton](https://github.com/cheton) in [#1159](https://github.com/trendmicro-frontend/tonic-ui/pull/1159)

- fix(react): remove false-positive `slotProps` warning in `useSlot` by [@cheton](https://github.com/cheton) in [#1162](https://github.com/trendmicro-frontend/tonic-ui/pull/1162)

- feat(react/portal): `Portal` now supports Shadow DOM by resolving its default container from the mounted root instead of `document.body`. by [@cheton](https://github.com/cheton) in [#1166](https://github.com/trendmicro-frontend/tonic-ui/pull/1166)

## 2.14.0

### Minor Changes

- feat: add `useSlot` for slot-based component customization by [@cheton](https://github.com/cheton) in [#1126](https://github.com/trendmicro-frontend/tonic-ui/pull/1126)

### Patch Changes

- Updated dependencies [[`d242a7e`](https://github.com/trendmicro-frontend/tonic-ui/commit/d242a7e7d0dcd9b4a5dea05b758420fb3b529f6f)]
  - @tonic-ui/utils@2.3.0

## 2.13.0

### Minor Changes

- feat(react): add `portalled` and `matchWidth` props to `Popper` by [@cheton](https://github.com/cheton) in [#1142](https://github.com/trendmicro-frontend/tonic-ui/pull/1142)

- feat(react): add `Autocomplete` component by [@cheton](https://github.com/cheton) in [#1147](https://github.com/trendmicro-frontend/tonic-ui/pull/1147)

### Patch Changes

- feat(react): add inline display to `Highlight` and `Mark` components by [@cheton](https://github.com/cheton) in [#1151](https://github.com/trendmicro-frontend/tonic-ui/pull/1151)

## 2.12.1

### Patch Changes

- feat(react): replace `getMemoizedState` with `useShallowMemo` hook by [@cheton](https://github.com/cheton) in [#1120](https://github.com/trendmicro-frontend/tonic-ui/pull/1120)

- feat(react): use fully rounded border-radius for `Badge` and `Tag` by [@cheton](https://github.com/cheton) in [#1125](https://github.com/trendmicro-frontend/tonic-ui/pull/1125)

## 2.12.0

### Minor Changes

- feat: Add `FormControl` components with comprehensive accessibility support by [@cheton](https://github.com/cheton) in [#1098](https://github.com/trendmicro-frontend/tonic-ui/pull/1098)

## 2.11.0

### Minor Changes

- feat(react/menu): add keyboard navigation support to `Submenu` component by [@cheton](https://github.com/cheton) in [#1086](https://github.com/trendmicro-frontend/tonic-ui/pull/1086)

- feat(react/menu): add `SubmenuTrigger` component to combine `MenuItem` functionality with submenu trigger behavior by [@cheton](https://github.com/cheton) in [#1091](https://github.com/trendmicro-frontend/tonic-ui/pull/1091)

### Patch Changes

- fix(react/menu): fix issue where menu does not receive click events when clicking submenu items in a portal by [@cheton](https://github.com/cheton) in [#1085](https://github.com/trendmicro-frontend/tonic-ui/pull/1085)

- fix(react/tag): correct disabled close icon color on hover state by [@cheton](https://github.com/cheton) in [#1087](https://github.com/trendmicro-frontend/tonic-ui/pull/1087)

## 2.10.0

### Minor Changes

- feat: add `Highlight` and `Mark` components by [@cheton](https://github.com/cheton) in [#1074](https://github.com/trendmicro-frontend/tonic-ui/pull/1074)

## 2.9.0

### Minor Changes

- feat: add a `variant` prop to `Link` and `LinkButton` components by [@cheton](https://github.com/cheton) in [#1067](https://github.com/trendmicro-frontend/tonic-ui/pull/1067)

### Patch Changes

- chore: update React dependencies to support v19 by [@cheton](https://github.com/cheton) in [#1065](https://github.com/trendmicro-frontend/tonic-ui/pull/1065)

- fix(react/Checkbox): correct border color for the `disabled` state by [@cheton](https://github.com/cheton) in [#1073](https://github.com/trendmicro-frontend/tonic-ui/pull/1073)

- feat: upgrade Emotion packages to support React 19 compatibility by [@cheton](https://github.com/cheton) in [#1076](https://github.com/trendmicro-frontend/tonic-ui/pull/1076)

- feat: support element `ref` compatibility in `PopoverTrigger` and `TooltipTrigger` for React 19+ by [@cheton](https://github.com/cheton) in [#1077](https://github.com/trendmicro-frontend/tonic-ui/pull/1077)
- Updated dependencies [[`322fcbd`](https://github.com/trendmicro-frontend/tonic-ui/commit/322fcbd0ed811953ddd36c1e080d4acb0a009838), [`bfcb4a0`](https://github.com/trendmicro-frontend/tonic-ui/commit/bfcb4a08e04dea80aa68923eff217402ce135ef7)]
  - @tonic-ui/react-base@2.0.4
  - @tonic-ui/react-hooks@2.2.1
  - @tonic-ui/react-icons@2.1.3

## 2.8.2

### Patch Changes

- refactor(react/popover): improve trigger validation and event handler logic by [@cheton](https://github.com/cheton) in [#1061](https://github.com/trendmicro-frontend/tonic-ui/pull/1061)

## 2.8.1

### Patch Changes

- feat(utils): add a lodash-compatible `get` function by [@cheton](https://github.com/cheton) in [#1057](https://github.com/trendmicro-frontend/tonic-ui/pull/1057)

- feat(react/checkbox): ensure consistent styling and correct indeterminate styles by [@cheton](https://github.com/cheton) in [#1058](https://github.com/trendmicro-frontend/tonic-ui/pull/1058)
- Updated dependencies [[`f4e783d`](https://github.com/trendmicro-frontend/tonic-ui/commit/f4e783dd3cac3db3111e876e94b497fc28fccf79), [`e9c5fa6`](https://github.com/trendmicro-frontend/tonic-ui/commit/e9c5fa60db6481cf7fc00b0706f6b12b195c7797)]
  - @tonic-ui/react-base@2.0.3
  - @tonic-ui/react-icons@2.1.2
  - @tonic-ui/styled-system@2.2.1
  - @tonic-ui/utils@2.2.0
  - @tonic-ui/react-hooks@2.2.0

## 2.8.0

### Minor Changes

- feat: enable keyboard support (`Enter`, `Space`) for triggering clicks on a custom trigger element (e.g., a styled `<div>`) by [@cheton](https://github.com/cheton) in [#1003](https://github.com/trendmicro-frontend/tonic-ui/pull/1003)

- feat: enable granular control over outside interactions for drawers and modals by [@cheton](https://github.com/cheton) in [#1033](https://github.com/trendmicro-frontend/tonic-ui/pull/1033)

### Patch Changes

- fix(react/accessibility): add missing `:focus-visible` outline styles for `Link` and `LinkButton` by [@cheton](https://github.com/cheton) in [`eea0dee`](https://github.com/trendmicro-frontend/tonic-ui/commit/eea0dee8f9073e04e1828e552c158058635c4c27)

## 2.7.3

### Patch Changes

- revert(react/InputGroup): restore pseudo-class from 'first-of-type' to ':first-child' to align with ui spec by [@tinaClin](https://github.com/tinaClin) in [#1038](https://github.com/trendmicro-frontend/tonic-ui/pull/1038)

## 2.7.2

### Patch Changes

- fix(react/modal): resolve `closeOnClickOutside` regression for nested modals and modal-drawer scenarios by [@cheton](https://github.com/cheton) in [#1027](https://github.com/trendmicro-frontend/tonic-ui/pull/1027)
- Updated dependencies [[`7e5e290`](https://github.com/trendmicro-frontend/tonic-ui/commit/7e5e290e1442010f39fdba01fdc8a1fa65627f9b)]
  - @tonic-ui/react-hooks@2.1.1

## 2.7.1

### Patch Changes

- fix(drawer): improve full-size drawer dimensions for full-screen span by [@GeorgiDS9](https://github.com/GeorgiDS9) in [#1013](https://github.com/trendmicro-frontend/tonic-ui/pull/1013)

- feat: utilize `useClickOutside` hook to close modals and drawers when clicking outside the content by [@cheton](https://github.com/cheton) in [#1017](https://github.com/trendmicro-frontend/tonic-ui/pull/1017)

- feat(react/search-input): change `_focus` to `_focusVisible` for the close button in `SearchInput` by [@cheton](https://github.com/cheton) in [#1014](https://github.com/trendmicro-frontend/tonic-ui/pull/1014)
- Updated dependencies [[`293fa08`](https://github.com/trendmicro-frontend/tonic-ui/commit/293fa083938aa737cc0705781ea0eabb68bde2b1)]
  - @tonic-ui/react-hooks@2.1.0

## 2.7.0

### Minor Changes

- feat: support arbitrary value types for `CheckboxGroup` and `RadioGroup` components by [@cheton](https://github.com/cheton) in [#1010](https://github.com/trendmicro-frontend/tonic-ui/pull/1010)

## 2.6.5

### Patch Changes

- feat(react/tag): update `_focus` to `_focusVisible` in `Tag` component to enable focus outline on keyboard navigation by [@cheton](https://github.com/cheton) in [#999](https://github.com/trendmicro-frontend/tonic-ui/pull/999)

## 2.6.4

### Patch Changes

- fix(react/InputGroup): replace the pseudo-class ':first-child' with ':first-of-type' by [@cheton](https://github.com/cheton) in [`89e6aea`](https://github.com/trendmicro-frontend/tonic-ui/commit/89e6aea55bbeef9808c7f4ac021121c70b7ae82c)

## 2.6.3

### Patch Changes

- feat: support `referenceRef` in `Popper` to address positioning issue by [@cheton](https://github.com/cheton) in [#991](https://github.com/trendmicro-frontend/tonic-ui/pull/991)

## 2.6.2

### Patch Changes

- feat: use `createTransitionStyle` to compose the `transition` style for various components by [@cheton](https://github.com/cheton) in [#977](https://github.com/trendmicro-frontend/tonic-ui/pull/977)

## 2.6.1

### Patch Changes

- feat(styled-system): introduce `_has`, `_is`, and `_not` style props to support functional pseudo-class selectors by [@cheton](https://github.com/cheton) in [#972](https://github.com/trendmicro-frontend/tonic-ui/pull/972)
- Updated dependencies [[`008d823`](https://github.com/trendmicro-frontend/tonic-ui/commit/008d82315a72b4069d043424ac98298fb46a4415)]
  - @tonic-ui/styled-system@2.2.0

## 2.6.0

### Minor Changes

- feat: `CircularProgress` component by [@cheton](https://github.com/cheton) in [#966](https://github.com/trendmicro-frontend/tonic-ui/pull/966)

- feat(react/date-pickers)!: deprecate `Calendar` and replace it with `DateCalendar` by [@cheton](https://github.com/cheton) in [#961](https://github.com/trendmicro-frontend/tonic-ui/pull/961)

- feat: eliminate the `lodash.get` dependency by [@cheton](https://github.com/cheton) in [#964](https://github.com/trendmicro-frontend/tonic-ui/pull/964)

## 2.5.1

### Patch Changes

- feat(react): add exports for `DefaultPropsProvider` and `useDefaultProps` by [@cheton](https://github.com/cheton) in [#950](https://github.com/trendmicro-frontend/tonic-ui/pull/950)

- feat(react/Popper): use the `useDefaultProps` hook for managing default props by [@cheton](https://github.com/cheton) in [#950](https://github.com/trendmicro-frontend/tonic-ui/pull/950)

- fix(react/theme): fixed a logical error in the `CSSVariables` component by correcting the condition to check for empty `cssVariables` by [@cheton](https://github.com/cheton) in [#953](https://github.com/trendmicro-frontend/tonic-ui/pull/953)

## 2.5.0

### Minor Changes

- feat(react): add `createTheme` for theme customization by [@cheton](https://github.com/cheton) in [#947](https://github.com/trendmicro-frontend/tonic-ui/pull/947)

### Patch Changes

- chore: update package description by [@cheton](https://github.com/cheton) in [`16744b9`](https://github.com/trendmicro-frontend/tonic-ui/commit/16744b95e35f4b97371f1ad685553915dd2d43ad)
- Updated dependencies [[`16744b9`](https://github.com/trendmicro-frontend/tonic-ui/commit/16744b95e35f4b97371f1ad685553915dd2d43ad)]
  - @tonic-ui/react-base@2.0.2
  - @tonic-ui/react-hooks@2.0.1
  - @tonic-ui/react-icons@2.1.1
  - @tonic-ui/styled-system@2.0.3
  - @tonic-ui/theme@2.0.1
  - @tonic-ui/utils@2.1.1

## 2.4.0

### Minor Changes

- feat(react/toast): enhance inline toast transition management by [@cheton](https://github.com/cheton) in [#941](https://github.com/trendmicro-frontend/tonic-ui/pull/941)

### Patch Changes

- Updated dependencies [[`22ccadf`](https://github.com/trendmicro-frontend/tonic-ui/commit/22ccadf3e35dac1bb20c43df2d8c2b1a5bf6d6fc)]
  - @tonic-ui/utils@2.1.0

## 2.3.0

### Minor Changes

- feat: improve `disabled` prop handling in `Button` and `ButtonGroup` by [@cheton](https://github.com/cheton) in [#930](https://github.com/trendmicro-frontend/tonic-ui/pull/930)

- fix: resolve bug with `isNameConflictRef.current` in `Checkbox` and `Radio` components by [@cheton](https://github.com/cheton) in [#935](https://github.com/trendmicro-frontend/tonic-ui/pull/935)

- feat(`react/scrollbar`): add `scrollViewProps` to enable passing custom props to the `ScrollView` component by [@cheton](https://github.com/cheton) in [#939](https://github.com/trendmicro-frontend/tonic-ui/pull/939)

## 2.2.0

### Minor Changes

- feat: introduce `DefaultPropsProvider` for setting default props in React components by [@cheton](https://github.com/cheton) in [#922](https://github.com/trendmicro-frontend/tonic-ui/pull/922)

## 2.1.0

### Minor Changes

- feat(react/DatePicker): add `closeOnSelect` prop to automatically close the date picker after a date is selected by [@cheton](https://github.com/cheton) in [#903](https://github.com/trendmicro-frontend/tonic-ui/pull/903)

- test(react/DatePicker): resolve failing test snapshots by [@cheton](https://github.com/cheton) in [#906](https://github.com/trendmicro-frontend/tonic-ui/pull/906)

- feat(react/Calendar): enhance keyboard navigation and date selection by [@cheton](https://github.com/cheton) in [#909](https://github.com/trendmicro-frontend/tonic-ui/pull/909)

### Patch Changes

- fix(react/OverflowTooltip): show the tooltip only when the string is truncated and the `disabled` prop is not true by [@tinaClin](https://github.com/tinaClin) in [#913](https://github.com/trendmicro-frontend/tonic-ui/pull/913)
- Updated dependencies [[`fa0f6cf`](https://github.com/trendmicro-frontend/tonic-ui/commit/fa0f6cf55672689cc2058c512f65afe3854e8e9a), [`272869f`](https://github.com/trendmicro-frontend/tonic-ui/commit/272869f92a6614a66767200a9a4cdf3d50bc07b1)]
  - @tonic-ui/utils@2.0.1
  - @tonic-ui/styled-system@2.0.2

## 2.0.3

### Patch Changes

- fix(react/OverflowTooltip): resolve tooltip misalignment issue with popup menu items by [@tinaClin](https://github.com/tinaClin) in [#894](https://github.com/trendmicro-frontend/tonic-ui/pull/894)

- feat(react): improve tooltip placement and offset calculations by [@cheton](https://github.com/cheton) in [#897](https://github.com/trendmicro-frontend/tonic-ui/pull/897)
