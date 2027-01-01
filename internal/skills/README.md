# Contributor skills

These skills support work on this library.

| Skill | Description |
| --- | --- |
| [tonic-ui-component-review](tonic-ui-component-review/SKILL.md) | Review components, check feature parity, and verify fixes |
| [tonic-ui-conventions](tonic-ui-conventions/SKILL.md) | Repository component structure, hooks, exports and conventions |
| [tonic-ui-icon-design](tonic-ui-icon-design/SKILL.md) | Design and review SVG icons against active Tonic UI icon families |
| [tonic-ui-plan](tonic-ui-plan/SKILL.md) | Planning library changes, acceptance tests, PR preparation, and delivery |
| [tonic-ui-pr](tonic-ui-pr/SKILL.md) | Library PR descriptions, commit-message drafts and changesets; no publication authorization |
| [tonic-ui-pr-review-comment](tonic-ui-pr-review-comment/SKILL.md) | Publish or refresh one PR summary; component reviews are drafts unless explicitly requested with `--post` or equivalent wording |
| [tonic-ui-slots](tonic-ui-slots/SKILL.md) | `slots`, `slotProps`, `useSlot` and legacy component/props migration |
| [tonic-ui-sx](tonic-ui-sx/SKILL.md) | `sx`, `__sx`, `composeSx` and consumer override precedence |
| [tonic-ui-technical-writing](tonic-ui-technical-writing/SKILL.md) | English documentation, translation, and review |
| [tonic-ui-theme-review](tonic-ui-theme-review/SKILL.md) | Review theme changes from source to rendered styles, types, inventory and test coverage |
| [tonic-ui-tokens-maintenance](tonic-ui-tokens-maintenance/SKILL.md) | Token capture, freshness, regeneration, classified relation reports and correspondence review |
| [tonic-ui-types](tonic-ui-types/SKILL.md) | React component JSDoc and props types |
| [tonic-ui-version](tonic-ui-version/SKILL.md) | This library's version registry, prereleases, docs labels and maintenance branches; never an app dependency bump |

## Use in a checkout

Start your coding agent from the repository checkout or a subdirectory. The
`.claude/skills/` and `.agents/skills/` directories contain relative symlink
adapters to these contributor skills:

- **Claude Code:** `.claude/skills/<name>`; for example `/tonic-ui-conventions`.
- **Codex:** `.agents/skills/<name>`; for example `$tonic-ui-conventions`.
- **OMP:** `/skill:tonic-ui-conventions` in the interactive session when `skills.enableSkillCommands` is enabled.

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
  Markdown references. The runner also includes sibling `SKILL.md` files and
  Markdown references linked directly from the entry in the same revision.
  It does not follow links in sibling files.
  A separate judge receives the prompt, expected outcome and
  answer and any supplied evidence. Budget two calls per case.
- **Routing** (`--mode routing`): The model selects one skill from the names and
  descriptions. The runner checks the exact name against the case owner. This tests
  catalog selection, not native skill loading. Budget one call per case.
- **Comparison** (`--compare origin/main`): Run current cases against a pinned Git
  revision and the working tree. This can double the call count. By default, only
  changed skills run. Use `--skill NAME` or `--all` to override the selection.
  New skills have no baseline. Deleted skills have no current cases.

Use `--changed origin/main` to evaluate the working tree only for skills with
tracked or untracked changes inside their directories.

Use `--output PATH` to save progress to a new, private JSON Lines file. Each
completed attempt appends one result after the run header. The final JSON report
still goes to stdout. Keep both reports outside the checkout. For example:

```sh
run_dir=$(mktemp -d)
yarn eval-skills --skill theme-review --repeat 2 --output "$run_dir/run.jsonl"
yarn eval-skills --retry-failed "$run_dir/run.jsonl" --dry-run
```

Retry accepts a progress log or a final JSON report. Select the same mode. Retry
runs each case that failed at least once, using current inputs. It does not resume
unfinished cases. Use `--repeat N` (1–100) to check variability. Each attempt
multiplies the call count. Reports include HEAD, the input digest, the start time
and elapsed milliseconds. Specify model IDs for reproducibility. A client default
is not a verified model identity.

### Write an evaluation case

Ask for each decision the judge must check. Accept equivalent wording. Do not
require extra commands, explanations or test runs unless the prompt or a safety
rule requires them. Distinguish a missing observation from an incorrect decision.

For an evidence-based case, list plain text files such as `fixtures/build.txt` in
`files`. Store them under the skill's `evals/fixtures/` directory. Use simple
file names and at most 64 KiB per file. Both the candidate and judge receive the
same evidence in behavior mode. Never put secrets or answer keys in fixtures.
Routing uses only the prompt and catalog. If evidence is intentionally missing,
check that the answer identifies the gap instead of inventing results.

Treat the JSON report as repository data. Exit code `0` means no current failures,
`1` means a current case failed, and `2` means an input or execution error.
Review failures before changing a skill. Model results can vary. This optional
command does not replace `yarn validate-ai-tooling` and does not run in CI.