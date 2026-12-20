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