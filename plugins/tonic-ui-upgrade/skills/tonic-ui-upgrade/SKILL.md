---
name: tonic-ui-upgrade
description: Use for consuming-app Tonic UI upgrades, v2-to-v3 migration, v3 prerelease semantic color and CSS variable changes, peer conflicts, and required versus optional edits. Not for ordinary frontend development, token selection, or Tonic UI library releases.
---

# Tonic UI application upgrades to and within v3

This skill migrates a **consuming application** to Tonic UI v3. It is not a Tonic UI library change and never a library release.

**Do not route a consuming-app upgrade into Tonic UI library release work.** Release work edits this repository's version registry, docs selectors, changelogs and release branches; it is a repository-side concern and is not part of the installed plugin. An app bump only changes the app's own dependencies, lockfile and code.

Default to **analysis and a concrete plan**. Apply task-scoped edits only when execution is explicitly requested.
If the user requires unchanged application source, test the target in isolation. Report any required source edit as a blocker. Do not rewrite compatible lookups or deploy the result.

## Inputs

- The app's `package.json` and lockfile, and its custom theme / `colorStyle` definitions.
- The installed `@tonic-ui/react` version and every other `@tonic-ui/*` package the app uses.
- The intended target version(s) — resolve one per package, not one global pin.
- The app's own source: which components, props, hooks, tokens and global styles it actually uses.

## Ground truth

Read the target version's real source before asserting anything:

1. **Package metadata** — each package's own `peerDependencies`/`dependencies` under `packages/*/package.json` in a Tonic UI checkout at the target revision. Peers differ per package (see [UPGRADE_RULES.md](UPGRADE_RULES.md) group P).
2. **Deprecations** — `warnDeprecatedProps(...)` call sites in `packages/react/src/**`. The call itself, its `alternative`, and its `willRemove` flag are the evidence; a comment mentioning a deprecation is not proof the warning is wired up. Some source comments and JSDoc are the only deprecation evidence (e.g. `SubmenuToggle`); read the declaration directly rather than assuming a runtime warning exists.
3. **Changelogs** — `packages/*/CHANGELOG.md` for the version that introduced a prop, slot or behavior.
4. **Migration guides** in `packages/react-docs/pages/migrations/`: check `migrating-from-v2-to-v3` and `migrating-color-tokens-from-v2-to-v3` against the target source. For theme changes, including upgrades between v3 prereleases, read [group T](UPGRADE_RULES.md#t-color-style-and-tokens) and check `migrating-to-singular-theme-keys` before classifying changes.

If a checkout is unavailable, use the app's installed package contents and the published docs, and record the freshness limit. Never invent a codemod, MCP tool, prop or version. The optional docs MCP (`use-docs` / `fetch-pages` / `fetch-codes`) is a convenience, not a prerequisite.

**Package availability boundary:** this repository has no `@tonic-ui/react-data-grid` or chart package. Do not present DataGrid or chart packages, peers, props or versions as Tonic UI packages. If an app separately depends on such a package, verify that package's own manifest and source; those rules are outside this repository's evidence. See group D.

## Classification

Label every candidate change. The four labels are defined and evidenced in [UPGRADE_RULES.md](UPGRADE_RULES.md):

| Label | Meaning |
| --- | --- |
| **Necessary** | The requested target/app will not build, install or behave correctly without it. |
| **Deprecated, still supported** | Works in v3; removal is a future release. Many callsites also log a dev-only warning, but some deprecations are documented without a live one — attribute any warning to the actual callsite ([UPGRADE_RULES.md](UPGRADE_RULES.md) group X). |
| **Optional adoption** | New v3 capability the app may adopt; not required to become a working v3 app. |
| **Manual decision** | Needs product/design/architecture judgment (global CSS scope, custom mappings, explicit sizing). |

A deprecation is **not** automatically a compile-breaking removal. Most v3 API changes are additive slots/props; the legacy prop and its replacement are merged, with the new slot winning on conflict. Not every deprecation emits a warning — see [UPGRADE_RULES.md](UPGRADE_RULES.md) group X for which ones do.

## Workflow

1. **Read the app.** List installed versions, peer conflicts, custom theme/`colorStyle`, and every usage site of each changed API.
2. **Resolve target versions** per package from real peer metadata; report where prose guidance disagrees with the manifest.
3. **Draft the plan** using [PLAN_TEMPLATE.md](PLAN_TEMPLATE.md): scope, action table with classifications + evidence, proof steps, manual decisions, out-of-scope.
4. **Execute only on request**, one rule group at a time, smallest necessary patch first. Preserve behavior unless a rule requires otherwise.
5. **Verify** against the plan's proof steps: build/typecheck, then the behavioral and visual checks for each changed surface. Report what was actually exercised and what was not.
6. **Note source conflicts** rather than fixing the library here.

## References

Read only the relevant rows. Combine them for changes that affect several areas. Links are skill-relative; `packages/` paths start at the Tonic UI repository root.

| When | Read before proceeding |
| --- | --- |
| Classifying package, provider, component, or deprecation changes | Relevant groups in [UPGRADE_RULES.md](UPGRADE_RULES.md) |
| Migrating `ButtonGroup` or reviewing `Grid` actions in `DrawerFooter` or `ModalFooter` | [Group B](UPGRADE_RULES.md#b-buttongroup-layouts) for separators, spacing, widths and optional footer changes |
| Comparing themes, including v3 prereleases | [Group T](UPGRADE_RULES.md#t-color-style-and-tokens), especially T1a before deciding whether code or CSS must change |
| Identifying an exact token or CSS variable | The `tonic-ui-tokens` skill's own inventory and lookup helper; check the snapshot revision against the target |
| Preparing a plan or reporting a result | [PLAN_TEMPLATE.md](PLAN_TEMPLATE.md) for evidence and rollback; [LANGUAGE_RULES.md](LANGUAGE_RULES.md) for language, evidence labels, and portability |
