# Tonic UI plugin marketplace

The `tonic-ui` marketplace offers independent plugins for applications that use
Tonic UI. Install only the plugins you need; none installs another.

| Plugin | Description |
| --- | --- |
| [tonic-ui-dev](tonic-ui-dev/skills/tonic-ui-dev/SKILL.md) | Develop and integrate Tonic UI in an app using relevant APIs and examples |
| [tonic-ui-tokens](tonic-ui-tokens/skills/tonic-ui-tokens/SKILL.md) | Resolve theme tokens or captured Figma variables and report the evidence |
| [tonic-ui-upgrade](tonic-ui-upgrade/skills/tonic-ui-upgrade/SKILL.md) | Plan or perform a consuming app's Tonic UI upgrade, including v2 to v3 |

## Installation

Add the marketplace once, then install the plugins you need. These commands
change your client's marketplace and plugin registry.

```bash
# Claude Code
claude plugin marketplace add https://github.com/trendmicro-frontend/tonic-ui.git
claude plugin install tonic-ui-dev@tonic-ui
claude plugin install tonic-ui-tokens@tonic-ui
claude plugin install tonic-ui-upgrade@tonic-ui

# Codex
codex plugin marketplace add https://github.com/trendmicro-frontend/tonic-ui.git
codex plugin add tonic-ui-dev@tonic-ui
codex plugin add tonic-ui-tokens@tonic-ui
codex plugin add tonic-ui-upgrade@tonic-ui

# OMP
omp plugin marketplace add https://github.com/trendmicro-frontend/tonic-ui.git
omp plugin install tonic-ui-dev@tonic-ui
omp plugin install tonic-ui-tokens@tonic-ui
omp plugin install tonic-ui-upgrade@tonic-ui
```

MCP is optional. Installing a plugin does not start MCP or change client settings.

## Upgrade

Refresh the marketplace, then update each installed plugin you use. Replace
`<plugin-name>` with a plugin name from the table.

```bash
# Claude Code
claude plugin marketplace update tonic-ui
claude plugin update '<plugin-name>@tonic-ui'

# Codex: refresh the marketplace and check the installed version
codex plugin marketplace upgrade tonic-ui
codex plugin list --marketplace tonic-ui --json

# OMP
omp plugin marketplace update tonic-ui
omp plugin upgrade '<plugin-name>@tonic-ui'
```

If a Codex plugin remains outdated, remove it with
`codex plugin remove '<plugin-name>@tonic-ui'` and reinstall it with
`codex plugin add '<plugin-name>@tonic-ui'`. Removal deletes its local cache;
setup may need to be repeated.

Restart Claude Code after updating. Start a new Codex session to use updated
skills. In an active omp session, run `/reload-plugins` or restart omp.
