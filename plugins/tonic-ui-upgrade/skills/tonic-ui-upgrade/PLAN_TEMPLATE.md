# Migration plan / report template

Use this for a consuming-app Tonic UI upgrade to or within v3. Replace every `{{...}}`. Delete guidance lines once answered; keep the structure. The same file serves as the **plan** (before execution) and the **report** (fill the outcome columns afterward).

Do not include a Changeset, a version bump of the Tonic UI library, or release steps — those belong to library contribution work, not an app upgrade.

---

## 1. Scope

- **App / repo:** {{name and path}}
- **Requested target(s):** {{e.g. @tonic-ui/react 3.0.0-alpha.1}}
- **Type:** consuming-app upgrade — *not* a Tonic UI library change or release.
- **Change requested:** ☐ plan only ☐ plan + execute
- **Source constraints per consumer:** {{unchanged source required or authorized edits; list each app separately}}
- **Source evidence used:** {{target revision / installed package contents / docs snapshot, and any freshness limit}}
- **Out of scope:** library source, other worktrees, releases, unrelated refactors.

## 2. Current state

| Item | Value | Evidence |
| --- | --- | --- |
| `@tonic-ui/react` installed | {{version}} | `package.json` / lockfile |
| Other `@tonic-ui/*` used | {{pkg@version, …}} | `package.json` / lockfile |
| `@emotion/react` / `styled` resolved | {{version(s)}} | `npm ls @emotion/react` |
| Duplicate Emotion majors? | ☐ no ☐ yes ({{…}}) | lockfile / `npm ls` |
| React / React DOM | {{version(s)}} | `package.json` / lockfile |
| Custom theme / `colorStyle`? | ☐ no ☐ yes ({{file, path}}) | app source |
| Provider setup | {{`TonicProvider` props in use: colorMode, colorStyle, useCSSBaseline, useCSSVariables, environment}} | app source |
| Target versions resolved per package | {{pkg@version, …}} | target `packages/*/package.json` peers |

## 3. Action table

One row per candidate change. **Classification:** NEC / DEP (deprecated, still supported) / OPT / MAN. **Status:** ☐ to do ☐ done ☐ n/a, filled during execution.

| # | Area | Change | Classification | Evidence (source path / doc / manifest) | Verification | Status |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Packages | … | | | | |
| 2 | Provider/CSS | … | | | | |
| 3 | slots | … | | | | |
| 4 | Portals | … | | | | |
| 5 | SubmenuTrigger | … | | | | |
| 6 | DataGrid / charts | … (N/A unless app owns a separate package) | | | | |
| 7 | Color style | … | | | | |
| 8 | Other props | … | | | | |
| 9 | Semantic color lookups (T1a) | {{old → current path; unchanged sites}} | | | | |
| 10 | Direct reads and overrides | {{file, old key → new key; `color.border.primary` vs. `color.border.interactive.primary.selected`}} | | | | |
| 11 | Raw CSS | {{declarations and reads; old → new variable, prefix and mode}} | | | | |

Rules and the source-verified prop tables live in [UPGRADE_RULES.md](UPGRADE_RULES.md).

### 3a. Evidence classification notes

For each row, state whether the classification came from:
- **Source** (target-version file/declaration), **Manifest** (peer/dependency), **Changelog** (version that introduced it), or **Guide** (public migration page) — and note any **conflict** between them.

Known conflicts to check:
- Package target: manifests say `3.0.0-alpha.1`, while the migration guide still says `3.0.0-alpha.0` → report, don't silently pick.
- `usePortal`: guide says deprecated, but `Popper.js` has its warning commented out.
- Custom `colorStyle`: preserved when supplied to `TonicProvider`; a missing **default** entry is a different case from a removed custom mapping.
- DataGrid/charts: absent from this repository → do not turn source-only package material into a Tonic UI package claim.

## 4. Manual decisions

Decisions that need human input; record the chosen answer and rationale.

| # | Decision | Options | Owner | Outcome |
| --- | --- | --- | --- | --- |
| 1 | CSS baseline/variables scope | standalone vs. embedded widget | | |
| 2 | Keep `*Component`/`*Props` now or migrate | leave (DEP) vs. migrate incrementally | | |
| 3 | Breakpoint-dependent layouts | review affected layouts vs. accept | | |
| 4 | Retained flat colors | keep supported flat keys vs. adopt v3 semantic tokens | | |
| 5 | Custom severity/risk mapping | keep custom vs. re-point to semantic tokens | | |
| 6 | Radius/font collision review | review affected surfaces vs. accept | | |
| 7 | DataGrid/chart packages (if app owns them) | verify separately vs. leave untouched | | |

## 5. Execution order (only if requested)

1. Capture baseline styles. Compare unchanged source with the target packages in isolation. Stop if a required edit violates the source constraints. Otherwise coordinate the dependency and lockfile update with required CSS and token changes (group T).
2. Provider / global-CSS scope changes.
3. Component API changes (slots, portalled, SubmenuTrigger, other deprecated props) — smallest patch first.
4. Optionally migrate retained colors and deprecated aliases.
5. Verification pass.

**Rollout decision per consumer:** {{staging checks, stop conditions, owner; previous lockfile and matching JS/CSS to restore together, cache invalidation and baseline recheck}}. Record the plan only; do not deploy.

## 6. Proof

For theme changes, record affected files and before/after computed styles from group T. Separate new regressions, existing issues, and untested states.

Record **what was actually run**, not what should pass.

| Check | Command / method | Result | Evidence |
| --- | --- | --- | --- |
| Install/dedupe | `npm ls @tonic-ui/react @emotion/react` | | |
| Typecheck | | | |
| Build | | | |
| Unit/behavior tests | | | |
| Light-mode render | | | |
| Dark-mode render | | | |
| Unchanged-source comparison | {{app, affected files, source edits or blockers}} | | |
| Decorative and state borders, focus and overlays | {{before/after computed styles and behavior for light/on, light/off, dark/on, dark/off; on/off = CSS variables}} | | |
| CSS output | {{current names present, no old preset aliases or accidental fallbacks}} | | |
| Overlay open/close/positioning | | | |
| Custom severity/risk appearance | | | |
| DataGrid/chart behavior | NOT_APPLICABLE for this repository; app-owned package only | | |

**Not exercised (report as UNVERIFIED, never PASS):** {{…}}

## 7. Source conflicts and open questions

- {{conflict / missing evidence / decision needed, with file paths}}

## 8. Findings summary

- **Necessary:** {{…}}
- **Deprecated but working:** {{…}}
- **Optional:** {{…}}
- **Manual:** {{…}}
- **Unverified / blocked:** {{…}}
