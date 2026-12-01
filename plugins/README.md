# Tonic UI plugin marketplace

The `tonic-ui` marketplace offers independent plugins for applications that use
Tonic UI. Install only the plugins you need; none installs another.

| Plugin | Use it for |
| --- | --- |
| [tonic-ui-dev](tonic-ui-dev/skills/tonic-ui-dev/SKILL.md) | Develop and integrate Tonic UI in an app using relevant APIs and examples |
| [tonic-ui-tokens](tonic-ui-tokens/skills/tonic-ui-tokens/SKILL.md) | Resolve theme tokens or captured Figma variables and report the evidence |
| [tonic-ui-upgrade](tonic-ui-upgrade/skills/tonic-ui-upgrade/SKILL.md) | Plan or perform a consuming app's Tonic UI upgrade, including v2 to v3 |

## Installation

Add the marketplace once, then install the plugins you want. These commands
change your client's marketplace and plugin registry. Replace
`/absolute/path/to/tonic-ui` with the root of your checkout. For Git-based
marketplace sources, use the public repository URL
`https://github.com/trendmicro-frontend/tonic-ui.git`.

```bash
# Claude Code
claude plugin marketplace add /absolute/path/to/tonic-ui
claude plugin install tonic-ui-dev@tonic-ui

# Codex
codex plugin marketplace add /absolute/path/to/tonic-ui
codex plugin add tonic-ui-dev@tonic-ui

# omp
omp plugin marketplace add /absolute/path/to/tonic-ui
omp plugin install tonic-ui-dev@tonic-ui
```

Replace `tonic-ui-dev` with another listed plugin name to install it.

MCP is optional. Installing a plugin does not start MCP or change client settings.
