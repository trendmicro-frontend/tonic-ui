# Contributing Guidelines

Thank you for your interest in contributing to Tonic UI!

All contributions are welcome. You can submit a pull request on GitHub or raise an issue on GitHub.

## Set Up Documentation Site

Follow these steps to set up the documentation site:

1. Fork the Tonic UI repository.

2. Clone the repository you forked to your local machine:
```bash
git clone https://github.com/<your_github_username>/tonic-ui.git
cd tonic-ui
```

3. With Node.js 24 and a Corepack-backed `yarn` command, install dependencies using the repository's pinned Yarn 4 release:
```bash
yarn install --immutable
```

4. Build the source code:
```bash
yarn build
```

5. Start a local development server for the documentation site:
```bash
cd packages/react-docs
yarn dev
```

You can now access the site locally at `http://localhost:3000`. Changes to the docs will be reflected in real-time.

To rebuild React components, navigate to `packages/react` and run:

```bash
cd packages/react
yarn build
```

This will reload the site with the new changes.

## JSX styling lint

Tonic UI still supports flat style props and named breakpoint maps. The
`no-flat-style-props` rule is an `sx`-first policy for the React browser
fixtures, not a ban on the flat style API. It checks bindings to known Tonic
UI components and statically named keys in literal JSX spreads, not wrappers
or unknown spread values.

The `runtime-safety` preset checks React source for declaration arrays inside
`sx`/`__sx` and for `composeSx(...)` spread into JSX props. Use explicit media or
container queries for responsive declarations. For example, replace
`sx={{ width: ['100%', '50%'] }}` with an array of whole styles. When the JSX
spans multiple lines, put each prop and each entry of a multiline style array
on its own line. Keep short, single-line JSX compact.

```jsx
<Box
  sx={[
    { width: '100%' },
    { '@media (width >= 40rem)': { width: '50%' } },
  ]}
/>
```

The `sx-formatting` preset warns when a multiline array literal passed directly
to `sx` or `__sx` on a Tonic UI component does not use this layout. Run
`eslint --fix` to apply the whitespace changes. Single-line arrays are unchanged.

The `inline-style` and `raw-html` presets are each opt-in and retain their
existing scope in the browser fixtures.

After changing styled-system props or component exports, build the affected
styled-system dependencies, then run
`yarn workspace @tonic-ui/eslint-plugin generate:rule-data`. The workspace build
checks the committed data without rewriting it.

## Tests and validation

Use Node.js 24 and the repository's pinned Yarn release. After building the
public packages, run:

```bash
yarn lint
yarn test
yarn test:scripts
yarn validate-ai-tooling
```

`yarn test` runs workspace tests. `yarn test:scripts` runs script Node.js and
shell tests. Node.js uses its default test reporter. Pass Node.js test runner
options after `yarn test:scripts`. Run `yarn test:e2e` for browser integrations.

The root lint configuration checks shared test infrastructure and the example
browser suite. Workspace tests use their package's lint configuration.

Plugin version review and CI failure comments are available for pull requests
from the same repository. Fork pull requests do not receive those reports.

## Submitting Changes

### Creating a pull request

1. Fork the Tonic UI repository and clone your fork.
2. Create a dedicated branch from `main`. Use `fix/<slug>`, `feat/<slug>`, or `docs/<slug>` as required by [AGENTS.md](AGENTS.md):
    ```bash
    git checkout -b docs/react-color-style
    ```
3. Make and commit your changes following the [Conventional Commits](#conventional-commits). When you run `git push`, it will trigger `yarn lint` and `yarn test` to ensure everything works as expected. Note that you might need to run `yarn` first to update all dependencies if a new dependency has been added.
    ```bash
    git push --set-upstream origin <your-branch-name>
    ```
4. Go back to the forked repository and [create a pull request](https://help.github.com/articles/creating-a-pull-request) against `main`. The format of the PR title follows [Conventional Commits](#conventional-commits). Add any required changeset only after the PR exists and its number is known.

### Adding a changeset

This monorepo uses [Changesets](https://github.com/changesets/changesets) for versioning and changelogs management. Changesets help in documenting updates, ensuring consistent versioning, and generating changelogs automatically. If you make changes to versioned packages, be sure to add a new changeset to document these updates.

#### When to add a changeset

After making changes, a changeset bot will comment on your pull request (PR) indicating whether you need to add a changeset or confirming that one has already been added. If your changes should result in a version bump, follow the steps below to add a changeset.

![image](https://github.com/trendmicro-frontend/tonic-ui/assets/447801/c11f7e12-5a1b-42be-be27-e7afcc2c1a92)

#### How to add a changeset

> If you are new to changesets, visit the [Changesets documentation](https://github.com/changesets/changesets/blob/main/docs/adding-a-changeset.md) to learn about changesets.

##### 1. Create a changeset file:

After the PR exists, use exactly `tonic-ui-pr-<PR_NUMBER>.md`, where `<PR_NUMBER>` is its number. Use one file per PR without letter or descriptive suffixes. If the number is unknown, draft the content but do not create a placeholder file.

```
.changeset/
  tonic-ui-pr-<PR_NUMBER>.md
```

##### 2. Write the changeset:

The changeset file should include the packages being released in the YAML front matter with associated semver bump types, followed by a summary of the changes in markdown. For example:

```mdx
---
'@tonic-ui/react': minor
'@tonic-ui/react-icons': patch
---

### Summary
* feat: added new `Button` component with enhanced styling options
* fix: fixed a bug in the `Modal` component that caused it to close unexpectedly
* feat: add new icons
```

##### 3. Review the changeset:
* Ensure that the package names in the YAML front matter are correct.
* Use the correct semver bump types (`major`, `minor`, `patch`).
* Provide a clear and concise summary of the changes.

## Shared Agent Skills

[AGENTS.md](AGENTS.md) contains the persistent policies and the task-to-skill index.
Task-specific workflows follow the [Agent Skills standard](https://agentskills.io/specification).

- Edit contributor skills in `internal/skills/<name>/` and application skills in
  `plugins/<name>/skills/<name>/`. Native discovery directories are adapters, not copies.
- Keep supporting files inside the same skill directory: `references/`, `scripts/`,
  `assets/`, or existing `evals/`.
- Use standard `name` and `description` frontmatter. Match `name` to the directory,
  keep descriptions within 1,024 characters, and put custom string metadata under
  `metadata`.
- Keep `SKILL.md` below 500 lines. Move detailed examples into directly linked
  references and state when the agent must read them.
- Resolve resource links relative to the skill directory. Label repository paths
  explicitly; do not rely on the session CWD or host-specific URI/import syntax.
- Keep mandatory policies in the root `AGENTS.md`, not only in optional skills.
  Do not add policy copies in tool-specific context files.

For a new contributor skill, update the task index and contributor skill validator,
then add matching discovery adapters as relative symlinks from the repository root:

```bash
ln -s ../../internal/skills/<name> .claude/skills/<name>
ln -s ../../internal/skills/<name> .agents/skills/<name>
```

Application skills are plugin-only: do not add them to either native adapter directory.

Use a checkout that preserves symlinks; do not replace links with independently
edited copies. Verify frontmatter, resource links, symlink targets, and actual skill
loading after changes. If `skills-ref` is already installed, use
`skills-ref validate <skill-directory>` without installing new dependencies.

Find contributor workflows and native discovery in the
[contributor skills catalog](internal/skills/README.md). For application-facing
plugins and installation, see the [plugin marketplace](plugins/README.md).
For validation and maintenance, see the [maintenance guide](scripts/README.md).
Both marketplace catalogs point to the three independent plugin directories;
each plugin manifest lists its own skill. Contributor workflows are never
bundled for consuming apps.

Token maintenance and classified relation reports are checkout-only contributor workflows;
consumer token lookup remains in the independent `tonic-ui-tokens` plugin. See the
[token relations report guide](scripts/README.md#token-relations-report). Report
generation is read-only and does not authorize capture, review or publication.

Do not add internal repository, intranet, Wiki, Confluence, or private Figma
locations to AI-tooling resources or active documentation. Use local evidence or
an operator-supplied authorized source instead; retain public Tonic UI links.

## Conventional Commits

### Overview

The [Conventional Commits](https://www.conventionalcommits.org) specification is a lightweight convention on top of commit messages.

The commit message should be structured as follows:

```
<type>(optional scope): <description>

[optional body]
[optional footer(s)]
```

The commit contains the following structural elements:

1. **fix:** a commit of the type `fix` patches a bug in your codebase (this correlates with `PATCH` in Semantic Versioning).
2. **feat:** a commit of the type `feat` introduces a new feature to the codebase (this correlates with `MINOR` in Semantic Versioning).
3. **BREAKING CHANGE:** a commit that has a footer `BREAKING CHANGE:`, or appends a `!` after the type/scope, introduces a breaking API change (correlating with `MAJOR` in Semantic Versioning). A BREAKING CHANGE can be part of commits of any type.
4. *Types* other than `fix:` and `feat:` are allowed, for example [@commitlint/config-conventional](https://github.com/conventional-changelog/commitlint/tree/main/%40commitlint/config-conventional) recommends `build:`, `chore:`, `ci:`, `docs:`, `feat:`, `fix:`, `perf:`, `refactor:`, `revert:`, `style:`, and `test:`.
5. *Footers* other than `BREAKING CHANGE: <description>` may be provided and follow a convention similar to git trailer format.

Additional types are not mandated by the Conventional Commits specification, and have no implicit effect in Semantic Versioning (unless they include a BREAKING CHANGE). A scope may be provided to a commit’s type, to provide additional contextual information and is contained within parenthesis, e.g., `feat(parser): add ability to parse arrays`.

### Commit Types

The table below summarizes the different commit types, descriptions, and the corresponding impact on the release version. This helps in understanding how each type of change affects the codebase and versioning:

Type    | Description | Release Version
:------ | :---------- | :--------------
`build` | Changes that affect the build system or external dependencies | `patch` release
`chore` | Other changes that don't modify source or test files | -
`ci` | Changes to CI configuration files and scripts | -
`docs` | Changes to documentation | -
`feat` | New feature for the user, not a new feature for build script | `minor` release
`fix` | Bug fix for the user, not a fix to a build script | `patch` release
`perf` | A code change that improves performance	| `patch` release
`refactor` | A code change that neither fixes a bug nor adds a feature | `minor` release
`revert` | Reverts a previous commit | -
`style` | Changes that do not affect the meaning of the code (white-space, formatting, missing semi-colons, etc) | -
`test` | Adding missing tests or correcting existing tests | -

### Examples

#### Commit message

```
docs: correct spelling of CHANGELOG
```

#### Commit message with scope

```
feat(react/box): add ability to support the `sx` prop
```

#### Commit message with `!` to draw attention to breaking change

```
feat!: change default button color

BREAKING CHANGE: The default button color has been changed from blue to gray.
```

#### Commit message with scope and `!` to draw attention to breaking change

```
feat(react/badge)!: deprecate `variantColor` prop

BREAKING CHANGE: The `variantColor` prop has been removed. Use the `color` prop instead.
```

#### Commit message with multi-paragraph body and multiple footers

```
feat(react/menu): add support for submenus

Add the ability to create submenus within the main menu component.
Updated the documentation to reflect the new submenu functionality.
Added tests to ensure that submenus are rendered correctly and interact as expected.

Reviewed-by: A
Reviewed-by: B
Refs: #456
```

```
fix(react/table): correct column alignment issue

Fixed a bug where columns were not aligned properly when the table had a fixed layout.
Adjusted the CSS to ensure that columns align correctly in all supported browsers.
Added regression tests to prevent this issue from occurring in the future.

Reviewed-by: C
Refs: #789
```
