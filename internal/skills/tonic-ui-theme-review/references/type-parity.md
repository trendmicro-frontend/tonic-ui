# Public theme type parity

Use built packages from the reviewed revision. Compare source, published entry points, emitted declarations and runtime values for the same inputs. If artifacts are stale or missing, report the blocker. Do not rebuild during review.

## Required evidence

When authorized, run these checks from the repository root. Otherwise, request results for the same SHA. Require both `strictNullChecks` settings for the default scan and the consumer fixture. Do not disable the other strict checks.

```sh
node scripts/check-theme-type-parity.mjs
for strict in true false; do
  yarn --cwd packages/react tsc --noEmit --strict --strictNullChecks "$strict" \
    --target ES2020 --module ESNext --moduleResolution node --jsx react \
    --esModuleInterop --skipLibCheck --types react \
    src/theme/__tests__/indexedLookup.test-d.tsx
done
```

Use `--verbose` on the scan to list `UNKNOWN` and `ANY` paths. Record each compiler result separately. The loop exit status only describes the last run. Check that the scan covers every default leaf, not a sample. Report totals by setting and classification. For each exception, include the path, lookup, inferred type and runtime result.

- `MATCH`: the inferred type agrees with the runtime kind for this case.
- `MISMATCH`: the type and runtime kind disagree.
- `UNKNOWN`: the declaration does not establish a concrete result.
- `ANY`: the result bypasses type checking.
- `UNRESOLVED`: the comparison could not establish a result.

Investigate every non-`MATCH`. Do not count missing rows, compiler failures or an empty scan as passes. A match does not prove that a union is precise or that an invalid operation fails.

## Consumer cases beyond default leaves

Pair runtime assertions with positive assignments and negative `@ts-expect-error` cases. Check that each rejection fails for the intended reason. Flag unused directives, casts that hide errors and unintended widening in either compiler mode.

- Compare dot, bracket and tuple paths. Test present and absent keys in `Record<string, string>` and `Record<number, string>`, with and without a numeric fallback. Include numeric tuple segments. With fallback `0`, reject unguarded `.toUpperCase()` and `.toFixed()` when either a string or a number can result.
- Distinguish an explicit key such as `'a["ink"]'` from a nested `a.ink` with a different value. Check literal precedence for declared keys. An open index signature does not prove that a literal key exists. Check brackets before and after an open map segment.
- Mix known, custom and missing keys in a union. Preserve all possible values and applicable fallbacks. Compare `createTheme`, `toColorMode`, `withColorMode`, typed `useTheme<typeof theme>()` and ambient `useTheme()`. Keep known defaults precise. Reject assumptions about provider-only keys in the ambient hook.
- Check `main: undefined`, both `_light` and `_dark` undefined, either side undefined, and asymmetric mode objects with different nested keys or value types. Compare both selections, the opposite mode and the caller fallback. Distinguish missing properties from explicit `undefined`. Preserve `0`, `false`, `''` and `null`. Check runtime behavior even when loose null checking widens a literal.
- Compare direct and embedded references, local and cross-scale aliases, and numeric targets. Repeat after interface-typed overrides and a second `createTheme` layer. Check breakpoint inference. Reject string-only methods on resolved numbers and number-only methods on interpolated strings.

Cite committed test paths and assertions. Check workflow filters, commands and logs before claiming CI ran either setting. List local runs and temporary probes separately. Neither a green build nor a probe replaces committed regression coverage.
