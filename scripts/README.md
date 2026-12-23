# Skills and plugin maintenance scripts

## Check plugins before pushing

`yarn lint` includes `yarn lint:plugins`. Run `yarn lint:plugins --base origin/main` to include working-tree version checks. Fetch the base first.

Run `yarn prepare` after installing dependencies in the primary checkout. Confirm that `git config --get core.hooksPath` returns `.husky`. Linked worktrees share this setting. Before the workspace checks, the hook checks outgoing branch tips against `origin/main`. For another PR base, use `PLUGIN_BASE_REF=origin/<branch> git push`. Tags and deletions skip the version check.

The guard reads committed files only. It never edits files or calls an AI service. Ask your coding agent to review the plugin diff before committing and recommend one release level per affected plugin with compatibility evidence. The author chooses the version. CI checks the actual PR base.

Run these commands from the repository root with the existing dependencies installed. The maintenance scripts use Node.js and require no additional installation. The script tests also require Node.js 24, Bash, Git, and `jq`. Skill content rules live in `scripts/skills/`; plugin and catalog rules live in `scripts/plugins/`. Token and documentation checkers stay with their owning plugin or skill. Token plugin `scripts/` are checkout-only maintenance tools; the installed lookup and all its runtime dependencies remain inside the declared skill directory.

The three independent consumer plugins are `tonic-ui-dev`, `tonic-ui-tokens`, and `tonic-ui-upgrade`. Contributor skills live under `internal/skills/` and are linked by the native adapters. `packages/mcp` and `tonic-ui-mcp.config.js` remain available for explicit MCP setup; installing a plugin does not start MCP or modify client settings.

## Composition entry point

`yarn validate-ai-tooling` runs all seven checks below, reports failures without stopping at the first one, and exits nonzero if any check fails. Local validation and CI use the same entry point. The checks do not regenerate tracked assets, change plugin versions, synchronize metadata, commit, push, or fetch design sources. The isolation check uses its own temporary plugin copy.

| Check | Direct command | Responsibility |
| --- | --- | --- |
| Skills | `node scripts/skills/validate-skills.mjs` | Contributor and plugin skill frontmatter, names, descriptions, content limits, resource links, contributor adapters, and obsolete root skill paths. |
| Plugins | `node scripts/plugins/validate-plugins.mjs` | Plugin identities and capabilities, declared versus packaged skills, resource containment, optional MCP retention, and version policy. |
| Marketplace | `node scripts/plugins/validate-plugin-marketplace.mjs` | Both catalogs, independent entries and sources, and catalog-versus-manifest metadata. |
| Tokens | `node plugins/tonic-ui-tokens/scripts/validate-tokens.mjs` | Source-derived inventory freshness, captured variable and relation integrity, and standalone lookup isolation. Accepts `--inventory <path>` and `--relations <path>`. |
| Documentation versions | `node internal/skills/tonic-ui-version/scripts/check-mcp-version.mjs` | Registry-derived version labels, required duplicates, and the README version table's `(current)` marker. Accepts `--label=<label>`. |
| Documentation index | `node internal/skills/tonic-ui-version/scripts/check-mcp-llms.mjs` | `llms.txt` page coverage and malformed links; `--mcp` additionally requires physical MDX pages. |
| Public locations | `node scripts/validate-public-links.mjs` | Rejects private locations and nonempty snapshot location fields in scoped AI-tooling resources and active documentation. Diagnostics identify the file, line, and kind without printing the location. |

| Environment variable | Meaning |
| --- | --- |
| `PLUGIN_BASE_REF` | Optional commit-ish for the plugin version baseline. When unset, only historical bump comparison is skipped; all static checks still run. An invalid explicit baseline fails. The plugins checker's `--base <ref>` takes precedence. |
| `VALIDATION_BRANCH` | Optional branch resolved through `tonic-ui-version.config.js`; `--label=<label>` takes precedence. Suffixed release branches resolve to their tracked release line; untracked branches fail. Without a branch, the checker resolves the local release line. |
| `VALIDATION_MCP` | `1` runs the documentation index checker with `--mcp` for physical-page validation. Any other value or unset uses source/template mode. |

The composition forwards the environment and passes `--mcp` only when requested. Run an individual checker directly for its other options. The registry maps `main` to `v3` and retains the `v2` and `v1` release lines; do not substitute design library versions for implementation labels.

```bash
# Static validation without historical plugin comparison.
yarn validate-ai-tooling

# Full PR validation using the actual base and target branch.
PLUGIN_BASE_REF=<pr-base-ref> VALIDATION_BRANCH=<base-branch> VALIDATION_MCP=1 yarn validate-ai-tooling

# Focused checks.
node scripts/plugins/validate-plugins.mjs --base <pr-base-ref>
node internal/skills/tonic-ui-version/scripts/check-mcp-version.mjs --label=v3
node internal/skills/tonic-ui-version/scripts/check-mcp-llms.mjs --mcp
node scripts/plugins/sync-plugin-marketplace-metadata.mjs
node scripts/validate-public-links.mjs
```

Run the relevant tooling tests with `yarn test:scripts`. Check a token
inventory without writing with
`node plugins/tonic-ui-tokens/scripts/generate-token-inventory.mjs --check`.
When the Claude CLI is already available, manifest validation is optional:

```bash
claude plugin validate .claude-plugin/marketplace.json
claude plugin validate plugins/tonic-ui-dev/.claude-plugin/plugin.json
claude plugin validate plugins/tonic-ui-tokens/.claude-plugin/plugin.json
claude plugin validate plugins/tonic-ui-upgrade/.claude-plugin/plugin.json
```

Static validation and isolated lookup tests check packaged resources; they do
not prove client discovery, installation, or visual and interaction behavior.

## Ownership and metadata

Skill compliance and obsolete root `skills/` paths belong to the skills checker. Plugin declarations, resource boundaries, old root manifests, duplicate client manifests, and MCP autostart belong to the plugins checker. The marketplace checker owns catalog structure and metadata agreement, not skill content. Privacy validation scans the delivered AI-tooling scope and the active root documents, not unrelated repository areas; it does not follow directory symlinks or inspect ignored raw caches.

Plugin manifests own version, description, and author. `node scripts/plugins/sync-plugin-marketplace-metadata.mjs` checks alignment by default; add `--write` only when intentionally synchronizing those fields into the Claude catalog. Invalid input or differing plugin-name sets fail before a write. The second marketplace catalog still has its own schema and is checked by the marketplace validator.

With an explicit baseline, plugin version validation compares delivery changes with the merge base and compares versions against the named base commit. Changed delivered skills, references, assets, and scripts require a version above the base; test paths and plugin-root `README.md`, `CHANGELOG.md`, and `LICENSE` do not trigger a bump. A new plugin needs a valid initial version rather than an additional bump. The checker returns review guidance and candidate versions, but an author must choose patch for compatible fixes, minor for backward-compatible capabilities, or major for incompatible instructions, outputs, or CLI contracts. Plugin versions are independent of library package versions.

Edit contributor skills in `internal/skills/<name>/` and application skills in
`plugins/<name>/skills/<name>/`. Keep resources inside their skill directory.
Plugin skill-directory symlinks must resolve inside their own plugin. Use a
checkout that preserves symlinks; never replace an adapter with an edited copy.
Claude and omp read `.claude-plugin/marketplace.json`; Codex reads
`.agents/plugins/marketplace.json`. Both catalogs point to the independent plugin
directories, and each plugin manifest declares only its own skill.

The version helpers require a Tonic UI checkout. They prefer the active CWD's
checkout, work from nested folders, and fail when a cache-loaded helper has no
checkout. The version checker requires all four duplicated-label files and the
root `README.md`; missing files or a missing `(current)` version-table marker
fail rather than skip.

Skill-only edits do not bump library packages. Versioned package changes follow
the repository's separate Changeset policy. When the PR number is unknown, draft
the content without creating a placeholder file. See the
[contributor guide](../CONTRIBUTING.md#shared-agent-skills) for authoring rules.

## Development evidence and optional capabilities

`tonic-ui-dev` follows app context, relevant documentation and actual examples,
integration with existing app conventions, then verification. Its MCP method uses
`use-docs`, `fetch-pages` and, when needed, `fetch-codes`; there is no separate MCP
skill or bundled changelog or known-issue snapshot. Investigate changelog or
source evidence when compatibility is in question or an update is requested,
not for every app task.

Reuse available MCP tools or a readable local checkout first. Suggest setup only
when needed evidence is unavailable. A clone followed by local reads does not
require dependency installation or MCP; running MCP from that checkout is another
optional path. See [connection methods](../plugins/tonic-ui-dev/skills/tonic-ui-dev/references/mcp-and-local-sources.md).
No clone, installation, service start or client configuration change is automatic.
Sources must be relevant to the app's version; missing evidence stays `UNVERIFIED`.

Figma, Confluence and Tonic documentation connectors can refresh evidence when
available and separately authorized; they are not prerequisites. Token lookup can
use bundled data, while development guidance requires retrieved or supplied source
evidence. If a client cannot inspect an image, request variable or style labels or
a text export and complete the reachable work.

The plugins declare no MCP servers, hooks, provider settings, credentials or
automatic setup. Root `.mcp.json` is removed. `packages/mcp`,
`tonic-ui-mcp.config.js` and the [manual MCP setup guide](../packages/react-docs/pages/getting-started/mcp/index.page.mdx)
remain available for explicit setup.

## Tokens and Figma captures

`plugins/tonic-ui-tokens/scripts/generate-token-inventory.mjs` derives the implementation snapshot from the Tonic UI v3 theme and utilities. Use `--check` to compare without writing, or `--output <path>` for an alternate destination. The token snapshot records the versions and source fingerprints at the last token change. The generator compares all token data and lookup settings. If only the theme version or source fingerprints change, it updates `scripts/inventory-freshness.json` in the token plugin, not the installed `tokens.json`. A React package version change alone updates neither file. Run the generator after a source change and commit any changed freshness record. A record-only change does not require a plugin version bump.

The partial [`token-relations.json`](../plugins/tonic-ui-tokens/skills/tonic-ui-tokens/assets/token-relations.json) ledger is separate reviewed correspondence, not generated theme source. It ships empty, so captured variables and theme tokens are `unreviewed`, not proven matches or absences. The Foundations and Semantic variable snapshots preserve the captured Tonic One v4 names and modes with location fields removed and identity fingerprints retained. Their applicability to Tonic UI v3 is unverified. No correspondence is implied by matching names or values. Regenerating the implementation snapshot does not overwrite the ledger or authorize a relation review. Captures contain variables, not every prototype or text style.

Figma variable capture tools live in `scripts/figma-variables/`. The development plugin downloads raw JSON for `convert-figma-variables.mjs`. Raw downloads and the ignored `.payloads/` cache may contain private keys and must remain in operator-controlled temporary storage, never published. See the [capture instructions](figma-variables/README.md) and [maintenance references](../internal/skills/tonic-ui-tokens-maintenance/references/) for separate capture, regeneration and relation-review authorizations. Final outputs are checked for private locations before writing; token values are not silently altered to pass privacy validation.

The generated [`tokens.json`](../plugins/tonic-ui-tokens/skills/tonic-ui-tokens/assets/tokens.json)
uses the v3 theme exports and the existing resolver and CSS-variable utilities.
Its metadata records the theme version, source revision and fingerprints; its
values include px/rem units and dark/light modes.

- Public primitive, semantic, retained legacy, state, chart, `main` and decimal-key
  paths are included. The inventory lists canonical paths and CSS names, not
  runtime lookup aliases. Compare `color.border.primary` for a decorative
  border with `color.border.interactive.primary.enabled` for a control state.
- Source-resolution status is distinct from design correspondence: `verified`
  describes a resolved implementation value, not design approval; unresolved
  source values remain explicit.
- RGB alone cannot identify the original Figma variable. Report actual role,
  state and mode candidates with confidence, and confirm identity from labels or
  an export without inferring a theme counterpart.
- The snapshot works offline. Compare it against the app's installed package
  version when available; it does not prove a newer release or an app's custom theme.

Capture, freshness checking, regeneration and correspondence review are separate
actions; each write or remote capture needs its own authorization. Report
generation is read-only and authorizes neither capture nor review. Do not
reconstruct or publish private source links.

Changes under `plugins/tonic-ui-tokens/scripts/` affect maintenance only.
Changes to the installed lookup scripts under `skills/tonic-ui-tokens/` still require a plugin version bump.

For a source-derived token change that requires regeneration:

```bash
node plugins/tonic-ui-tokens/scripts/generate-token-inventory.mjs
# Select the affected plugin version in its manifest after reviewing compatibility.
node scripts/plugins/sync-plugin-marketplace-metadata.mjs --write
PLUGIN_BASE_REF=<pr-base-ref> VALIDATION_BRANCH=<base-branch> yarn validate-ai-tooling
yarn test:scripts
```

### Read-only token lookup

Resolve the script relative to the **loaded skill directory**, including in a
plugin cache. It needs no Tonic UI checkout or npm dependency:

```bash
node <skill-dir>/scripts/lookup-tokens.mjs --theme-token 'component.keyboardFocused.outerFocusRing'
node <skill-dir>/scripts/lookup-tokens.mjs --theme-token 'border.1.*'
node <skill-dir>/scripts/lookup-tokens.mjs --theme-token 'color.text.*'
node <skill-dir>/scripts/lookup-tokens.mjs --figma-variable 'semantic:Color/text/primary'
node <skill-dir>/scripts/lookup-tokens.mjs --figma-variable 'Color/text/**'
```

Supply exactly one selector. JSON output includes inventory records or captured
variables and their separate correspondence status. Theme results preserve
values and emitted CSS variables; Figma results retain their library. `*`
matches within one path segment and `**` matches zero or more complete segments.
Matching is case-sensitive, and patterns should be shell-quoted. Bare Figma paths
and exact keys search all libraries; a `semantic:` or `foundations:` prefix
narrows scope. Wildcards match Figma paths, not keys. Unknown valid selectors
return `{ meta, results: [] }` with exit 0, not a guessed fallback. Malformed
selectors fail. There is no free-text or curated alias search. See the
[token skill](../plugins/tonic-ui-tokens/skills/tonic-ui-tokens/SKILL.md) for
the full lookup and evidence workflow.

### Token relations report

From the repository root, run the checkout-only report generator:

```bash
node plugins/tonic-ui-tokens/scripts/report-token-relations.mjs
node plugins/tonic-ui-tokens/scripts/report-token-relations.mjs --help
node plugins/tonic-ui-tokens/scripts/report-token-relations.mjs > "$TMPDIR/tonic-tonic-ui-relations.md"
```

The first command writes deterministic Markdown to stdout and does not create a file.
For example, stdout begins with:

```markdown
# Figma variable ↔ theme token relations
```

It uses the local theme inventory and Figma variable snapshots plus the partial
`token-relations.json` ledger as its source of truth; it does not query live Figma.
The Tonic One v4 captures have unverified applicability to Tonic UI v3. The shipped
Tonic UI ledger is empty, so every endpoint is listed as unreviewed. The report has
six ordered classifications:

- **Mapped** — current positive relation reviews.
- **Stale reviews** — reviews whose endpoint, mode or snapshot evidence has changed;
  their original status remains visible, but they are not current counterpart edges.
- **Reviewed Figma-only** — explicit current scoped reviews that found no theme counterpart.
- **Reviewed theme-only** — explicit current scoped reviews that found no captured Figma counterpart.
- **Unreviewed Figma variables** — captured variables with no review.
- **Unreviewed theme tokens** — inventory tokens with no review.

Unreviewed is not a reviewed absence. Review sections are grouped by Figma library and
collection when a Figma endpoint exists, otherwise by theme scale; missing endpoints have
a separate group. Unreviewed variables are grouped by library/collection and unreviewed
tokens by scale. Counts count rows, not distinct endpoints: each review appears once,
so one-to-many and other multiple reviews can repeat an endpoint; each unreviewed
endpoint appears once. Empty sections say `None.`.

Report generation is read-only and does not authorize capture or relation review.
Output may contain internal token names or review reasons; do not publish without
authorization. Remove only task-owned redirected files when no longer needed.

## Release snapshot flow

The target `ci-version` package script runs Changesets versioning, updates the lockfile, and then invokes `plugins/tonic-ui-tokens/scripts/update-release-token-snapshot.mjs`. The updater accepts no arguments and stops at the first failing phase:

1. Generate the implementation snapshot.
2. If its bytes differ from fixed HEAD, set the tokens plugin version to the HEAD patch plus one.
3. Explicitly synchronize marketplace metadata with `--write`.
4. Validate tokens.
5. Validate plugins against HEAD.
6. Validate the marketplace.

A rerun from the same HEAD does not accumulate bumps; interrupted reruns use the same fixed baseline. The updater does not refresh Figma captures or relation reviews, commit, or push. It requires the independent tokens manifest at HEAD; exercise release behavior in isolated fixture repositories rather than running the updater against a pre-backport HEAD.

## Tests

Root `yarn test` runs workspace test scripts only. Run `yarn test:scripts` separately for repository scripts and tooling. It discovers `*.test.mjs` files in `scripts/**/__tests__/`, `internal/skills/**/scripts/__tests__/`, and `test/__tests__/`, and recursively under plugin `__tests__/` directories. It skips hidden paths and `node_modules`, does not follow directory symlinks, and accepts symlinked test files. Place tests with the scripts or skills they exercise.

The runner uses the standard Node test reporter and forwards Node test options, for example `yarn test:scripts --test-name-pattern='selected case'`. After the Node tests pass, it runs `scripts/**/__tests__/*.test.sh` in order with Bash. Shell tests are not filtered by Node options. Either a Node or shell failure stops the run and returns a nonzero status. At least one Node test and one shell test are required.

The suites cover shared validators and composition, Figma conversion and export, contributor/version scripts, plugin packaging and metadata, token inventory and provenance, isolation, release snapshot phases, public-link enforcement, script discovery, and PR preview scripts. Temporary fixtures remove their own files; fixture Git commits are confined to isolated temporary repositories. These tests verify tooling and data contracts, not AI response quality. Run `yarn validate-ai-tooling` separately for repository validation.
