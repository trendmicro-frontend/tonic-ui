---
name: tonic-ui-theme-review
description: Review Tonic UI theme token changes end to end, including resolver behavior, declarations, rendered styles, inventory, migration risk and committed test coverage. Not for token lookup or routine component review.
---

# Tonic UI theme change review

Review only. Do not edit, regenerate, install, publish, or post a review. Use existing evidence first. Run scoped checks only when authorized. Report missing build inputs instead of treating old output as current.

Record the requested base and head SHAs (default base: `origin/main`). Inspect the merge-base diff, new files and relevant callers. Separate local edits from PR changes. Check CI against the same head. For a full review, follow every applicable row. For a narrow review, follow only affected rows and their consumers.

Combine applicable routes. Links are skill-relative. Run commands from the repository root.

| Change | Evidence to inspect before deciding |
| --- | --- |
| Default, override or namespace | Compare raw and resolved paths, types and values from `packages/theme/src` through React `createTheme`. Apply the preset rules below. |
| Resolver or variable output | Trace a direct alias and an embedded reference through `packages/utils/src/internal/resolveTheme.js`, `packages/react/src/theme/utils/css-vars.js` and `CSSVariables`. Check the binding rules below. |
| Full review, default tokens, lookup, resolution, overrides or public types | Read [Type parity](references/type-parity.md) before judging the public API. Require the `check-theme-type-parity.mjs` default scan and the indexed fixture with `strictNullChecks` on and off. |
| Rendering | Follow Styled System scale selection and getter through Box, Emotion and the hook. Check affected charts, components, docs and examples. Compare computed styles, not just snapshots. |
| Inventory or source fingerprint | Read [token maintenance](../tonic-ui-tokens-maintenance/SKILL.md) before checking freshness. Compare generated paths and CSS names with the public runtime, including shadow parents and main leaves. |
| Consumer contract | Review the migration guide, upgrade skill, existing applications and changesets. Search declarations, reads, fallbacks, dynamic names and custom prefixes. Identify coordinated deployment and rollback requirements. |

## Preset rules

Check the v3 preset against the separate v2 entry. Check that `radius.none` is numeric `0` in both units. Do not restore `shadow.none`. Compare all 92 flat application colors to their historical values, not nested shades. Keep deprecated `circle` (50%) distinct from `circular` on rectangles. Verify singular precedence within a layer and input order across layers. Test frozen inputs, hidden getter identity, spread and JSON, warning deduplication and production silence. Check exact color paths before published-name fallback, including `actions` to `action`. Do not strip `_dark`, `_light` or responsive `_`. Lookup compatibility does not rename overrides or CSS.

Verify that semantic color keys are public at every depth and the inventory has no private paths. Check decorative borders under `color.border`, including `fixed` and `inverse`, separately from `primary`, `negative` and `promotion` states under `color.border.interactive`. Compare `border.decorative.primary` with `border.primary` and both `border._primary.enabled` and `border.primary.enabled` with `border.interactive.primary.enabled`. Exercise old paths through `theme.get`, `token.color`, props, `sx` and references. Require canonical paths for direct reads, overrides, inventory and emitted CSS.

## Binding and rendering rules

- Check local lookup before global lookup, cycles, repeated references and cross-scale chains. Separate missing values from zero, false, empty string and null. Exercise direct and aliased null through a rendered component.
- A direct main reference reuses its target. An interpolated main needs its own mode values. Check fixed and ambient modes, missing modes, custom selectors and nested light → dark → light scopes. Reject unresolved paths, object strings, flattened collisions, dangling aliases and obsolete CSS declarations.
- Compare px and rem, variables on and off, responsive boundaries, physical and logical corners, stacking and typography. Check server markup, hydration node reuse and a subsequent mode change. Separate intended visual changes from regressions.

## Evidence and verdict

Map each changed behavior to a committed test path and assertion. Distinguish unit, type, browser and tooling tests from temporary probes. Verify that the test would catch the old behavior. A green build alone does not prove type or browser coverage.

Use the checkout's scripts and CI filters. Typical scoped checks:

```sh
yarn --cwd packages/styled-system test --runTestsByPath src/transforms/__tests__/getter.test.js
yarn --cwd packages/react test --testPathPattern=theme/__tests__/
yarn --cwd packages/react test:types
yarn test:e2e react --grep @color-mode
node plugins/tonic-ui-tokens/scripts/generate-token-inventory.mjs --check
```

For type parity, report per-mode classifications, failing paths and gaps in committed coverage. Mark missing evidence as blocked or not run, not a pass.

For versioned changes, inspect the actual changeset in the PR diff. Check its filename, affected publishable packages, bump levels, and migration instructions. A green workflow alone does not prove coverage. Compare each changed package's shipped JavaScript and declarations, including bundled global types, with the changeset. Explain each omission, including private packages and comment-only edits.

## Review report

- Scope: base and head SHAs, local differences, and CI revision.
- Findings by severity: file and line, input, expected and observed results, baseline, impact, and smallest fix. Label static inferences.
- Evidence: declaration and runtime parity, changeset coverage, and checks passed, failed, blocked, or not run. Separate local probes from CI and committed tests.
- Decision: merge recommendation and residual risks.
