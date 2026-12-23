# Tonic UI contributor skills

These skills support work on the Tonic UI library.

| Skill | Use it for |
| --- | --- |
| [tonic-ui-component-review](tonic-ui-component-review/SKILL.md) | Review component APIs, behavior, compatibility, examples and tests against a pinned baseline |
| [tonic-ui-conventions](tonic-ui-conventions/SKILL.md) | Repository component structure, hooks, exports and conventions |
| [tonic-ui-icon-design](tonic-ui-icon-design/SKILL.md) | Design and review SVG icons against active Tonic UI icon families |
| [tonic-ui-plan](tonic-ui-plan/SKILL.md) | Planning library changes, acceptance tests, PR preparation, and delivery |
| [tonic-ui-pr](tonic-ui-pr/SKILL.md) | Library PR descriptions, commit-message drafts and changesets; no publication authorization |
| [tonic-ui-slots](tonic-ui-slots/SKILL.md) | `slots`, `slotProps`, `useSlot` and legacy component/props migration |
| [tonic-ui-sx](tonic-ui-sx/SKILL.md) | `sx`, `__sx`, `composeSx` and consumer override precedence |
| [tonic-ui-technical-writing](tonic-ui-technical-writing/SKILL.md) | English documentation, translation, and review |
| [tonic-ui-theme-review](tonic-ui-theme-review/SKILL.md) | Review theme changes from source to rendered styles, types, inventory and test coverage |
| [tonic-ui-tokens-maintenance](tonic-ui-tokens-maintenance/SKILL.md) | Token capture, freshness, regeneration, classified relation reports and correspondence review |
| [tonic-ui-types](tonic-ui-types/SKILL.md) | React component JSDoc and props types |
| [tonic-ui-version](tonic-ui-version/SKILL.md) | This library's version registry, prereleases, docs labels and maintenance branches; never an app dependency bump |

## Use in a checkout

Start the client from the Tonic UI checkout or a subdirectory. The
`.claude/skills/` and `.agents/skills/` directories contain relative symlink
adapters to these contributor skills:

- **Claude Code:** `.claude/skills/<name>`; for example `/tonic-ui-conventions`.
- **Codex:** `.agents/skills/<name>`; for example `$tonic-ui-conventions`.
- **omp:** the native adapters; for example `skill://tonic-ui-conventions`.

Use a checkout that preserves symlinks. Edit the skill in `internal/skills/`,
not its discovery adapters. See the [contributor guide](../../CONTRIBUTING.md#shared-agent-skills)
for authoring rules and the [maintenance guide](../../scripts/README.md) for
validation.

## Evaluate contributor skills

Run these commands from the repository root. Preview the case list before you
send repository content to a model. A dry run does not need a model client.

```sh
yarn eval-skills --all --dry-run
yarn eval-skills --skill technical-writing --case conditional-instructions --client omp
yarn eval-skills --skill technical-writing --case conditional-instructions --client claude
yarn eval-skills --skill technical-writing --case conditional-instructions --client codex
```

Choose one installed CLI with `--client`. Use a provider approved for the selected
content. Model calls can incur charges. Check the effective provider before you run:

| Client | Execution settings |
| --- | --- |
| OMP (`omp`, default) | Disables tools, skill discovery, extensions, and context files. |
| Claude Code (`claude`) | Uses bare mode without built-in tools or slash commands. Bare mode does not use saved OAuth or keychain credentials. |
| Codex CLI (`codex`) | Runs an ephemeral read-only session with shell and web search disabled. Ignores user configuration, including custom provider settings. |

Each call starts in a separate temporary directory. Client isolation differs.
Use `--model ID` to select a model and `--judge ID` to override the grading model
in the same client. Otherwise the judge uses the candidate model.

- **Behavior** (default): The candidate receives the prompt, `SKILL.md` and its
  Markdown references. A separate judge receives the prompt, expected outcome and
  answer. Budget two calls per case. File inputs are not supported.
- **Routing** (`--mode routing`): The model selects one skill from the names and
  descriptions. The runner checks the exact name against the case owner. This tests
  catalog selection, not native skill loading. Budget one call per case.
- **Comparison** (`--compare origin/main`): Run current cases against a pinned Git
  revision and the working tree. This can double the call count. By default, only
  changed skills run. Use `--skill NAME` or `--all` to override the selection.
  New skills have no baseline. Deleted skills have no current cases.

Use `--changed origin/main` to evaluate the working tree only for skills with
tracked or untracked changes inside their directories.

Treat the JSON report as repository data. Exit code `0` means no current failures,
`1` means a current case failed, and `2` means an input or execution error.
Review failures before changing a skill. Model results can vary. This optional
command does not replace `yarn validate-ai-tooling` and does not run in CI.