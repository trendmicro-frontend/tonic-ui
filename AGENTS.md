# AGENTS.md

## PR and Changeset Creation Policy

- Commit, push, and create or update PRs only when the user explicitly requests the action. The workflow below does not grant authorization.

- Open PRs from a dedicated branch (`fix/<slug>`, `feat/<slug>`, `docs/<slug>`), not from `main`.
- Changeset files MUST contain the PR number: `.changeset/tonic-ui-pr-<PR_NUMBER>.md`. Never use a descriptive-only filename.
- Use one changeset file per PR, without letter or descriptive suffixes. List all affected publishable packages and their bump types in that file.
- If the PR number is unknown, provide only a changeset content draft. Do not create a placeholder file or open a PR merely to obtain the number.
- The PR number is only known after PR creation, so the changeset is always added after the PR exists:
  1. Commit the code changes (without a changeset) and push the branch.
  2. Open the PR against `main`.
  3. Add `.changeset/tonic-ui-pr-<PR_NUMBER>.md` and commit it to the same PR branch.
- Changeset format (Changesets conventions; package and bump type match the touched package):

  ```md
  ---
  "@tonic-ui/react": patch
  ---

  fix(react/button): <summary of the fix>
  ```

## Shared Agent Skills

OMP is the primary agent. `internal/skills/` owns repository contributor skills;
`plugins/` owns three independently installable application skills.
`.agents/skills/` and `.claude/skills/` each contain the same direct relative
discovery links to `internal/skills/<name>/` only. Edit the physical source, never the adapters.
Application skills are exposed through their individual plugins, not native adapters.
See the [plugin marketplace](plugins/README.md) for application skills and
[contributor skills](internal/skills/README.md) for repository workflows.

When you change a contributor skill or its references, check the skill's
`evals/evals.json` for cases that cover each changed decision. Add or update a
prompt and its expected outcome for uncovered behavior. Include a case where
the rule should not apply if the distinction matters. If existing cases suffice,
name them in the review. For wording-only changes, explain why the expected
behavior is unchanged. Run `yarn validate-ai-tooling` and report any behavioral
evaluation separately. A valid file does not prove that the skill produces the
expected response.

Before starting a matching task, load the relevant skill's `SKILL.md`. Use more
than one skill when the task spans multiple areas, and read its linked references
when instructed. The paths below are relative to the repository root, not the CWD.

| Task | Skill instructions |
| --- | --- |
| Figma/screenshot token resolution and typography | [tonic-ui-tokens](plugins/tonic-ui-tokens/skills/tonic-ui-tokens/SKILL.md) |
| Application frontend development highlights and optional release checks | [tonic-ui-dev](plugins/tonic-ui-dev/skills/tonic-ui-dev/SKILL.md) |
| Consuming application upgrades; current v2-to-v3 migration guidance | [tonic-ui-upgrade](plugins/tonic-ui-upgrade/skills/tonic-ui-upgrade/SKILL.md) |
| Review components, compare feature parity or verify component fixes | [tonic-ui-component-review](internal/skills/tonic-ui-component-review/SKILL.md) |
| Library component structure, hooks, exports, browser E2E fixtures, and repository conventions | [tonic-ui-conventions](internal/skills/tonic-ui-conventions/SKILL.md) |
| Design, redraw, or review Tonic UI SVG icons | [tonic-ui-icon-design](internal/skills/tonic-ui-icon-design/SKILL.md) |
| Write, translate, or review documentation | [tonic-ui-technical-writing](internal/skills/tonic-ui-technical-writing/SKILL.md) |
| Library change plans, acceptance tests, PR preparation, and delivery | [tonic-ui-plan](internal/skills/tonic-ui-plan/SKILL.md) |
| Library PR descriptions, commit message drafts, and changesets | [tonic-ui-pr](internal/skills/tonic-ui-pr/SKILL.md) |
| Library `slots`, `slotProps`, `useSlot`, and legacy component/props migration | [tonic-ui-slots](internal/skills/tonic-ui-slots/SKILL.md) |
| Library `sx`, `__sx`, `composeSx`, and style precedence | [tonic-ui-sx](internal/skills/tonic-ui-sx/SKILL.md) |
| Token snapshot capture, freshness, regeneration, reviewed relations and report generation | [tonic-ui-tokens-maintenance](internal/skills/tonic-ui-tokens-maintenance/SKILL.md) |
| Library React component JSDoc and props types | [tonic-ui-types](internal/skills/tonic-ui-types/SKILL.md) |
| Library version bumps, prereleases, and maintenance branches | [tonic-ui-version](internal/skills/tonic-ui-version/SKILL.md) |

Skills are task-specific instructions, not replacements for the policies above
or the host agent's tool and safety rules.

## Browser Evidence

Browser screenshots are opt-in: `E2E_SCREENSHOTS=1`. Every capture goes through
`test/e2e/screenshots.mjs`, never `page.screenshot` directly. Files live in
`.e2e/screenshots/<scenario>/<case>/` in the owning workspace and are named
`<artifact>.<variant>.png`: `screenshot.light.png`, `screenshot.dark.png`, or
`screenshot.png` for a case with no colour-mode variant. Each case directory also
holds a `manifest.json` recording the props and fixture URL that produced the
shot. See [`test/e2e/README.md`](test/e2e/README.md) for the full contract.
