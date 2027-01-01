# @tonic-ui/mcp

A Model Context Protocol (MCP) server for Tonic UI.

For AI assistant setup, start with the [Tonic UI plugin marketplace](https://github.com/trendmicro-frontend/tonic-ui/blob/main/plugins/README.md). Installing a plugin does not configure or start MCP. If you also want to use MCP, follow the manual setup below.

## Overview

The Tonic UI MCP server provides structured access to Tonic UI documentation and resources. It enables AI agents and tools to retrieve detailed information about Tonic UI, including:
* Accurate, official documentation
* Up-to-date information directly from the source
* Reliable answers based on authoritative content

Learn more about MCP in the [official MCP documentation](https://modelcontextprotocol.io/introduction).

## Quickstart

### Prerequisites

To get started, first clone the Tonic UI repository by running:
```bash
git clone https://github.com/trendmicro-frontend/tonic-ui.git
```

Replace `/path/to/tonic-ui` with the absolute path to your local clone.

> ⚠️ The current MCP solution for Tonic UI is not a cloud-hosted service. You must clone the repository and run the MCP server locally in order to use it.

### Configure MCP servers in AI coding assistants

Choose the instructions for your client. Each client starts the server locally over stdio.

#### Codex

Run the following command:

```bash
codex mcp add tonic-ui -- npx -y @tonic-ui/mcp --config /path/to/tonic-ui/tonic-ui-mcp.config.js
```

Run `codex mcp list` to verify that `tonic-ui` is listed.

#### Claude Code

Run the following command:

```bash
claude mcp add --transport stdio tonic-ui -- npx -y @tonic-ui/mcp --config /path/to/tonic-ui/tonic-ui-mcp.config.js
```

Run `claude mcp list` to verify that `tonic-ui` is listed.

#### OMP

Add the `tonic-ui` entry to `~/.omp/agent/mcp.json` for your default user profile. To configure only the current project, use `.omp/mcp.json` in the project root instead. Keep any existing entries under `mcpServers`. See the [OMP MCP configuration guide](https://github.com/can1357/oh-my-pi/blob/main/docs/mcp-config.md#preferred-config-locations) for named profiles and other configuration locations.

```json
{
  "mcpServers": {
    "tonic-ui": {
      "type": "stdio",
      "command": "npx",
      "args": [
        "-y",
        "@tonic-ui/mcp",
        "--config",
        "/path/to/tonic-ui/tonic-ui-mcp.config.js"
      ]
    }
  }
}
```

Start or reload OMP. Run `/mcp list` in OMP to verify that `tonic-ui` is listed.

## Read package changelogs

If you configured MCP, use `fetch-pages` to read documentation pages or a known package `CHANGELOG.md`.
For a configuration file at the Tonic UI repository root, pass:

```json
{
  "urls": [
    "packages/react/CHANGELOG.md",
    "packages/react-icons/CHANGELOG.md"
  ]
}
```

Relative paths resolve from the configuration file's directory on the MCP server,
not from the consuming app's working directory. Absolute local paths and `file://`
URLs are also supported. HTTP(S) requests remain limited to `localhost` and
`127.0.0.1`; a GitHub web link is not automatically a readable MCP resource.

This tool returns file content, not a version-selected change report. Resolve each
app package's installed version first; for an upgrade, select entries in
`(source version, target version]` using prerelease-aware version comparison.
Record the source revision and check implementation claims against the matching
package source. A `v3` documentation label alone does not establish that match.

## Supported transports

The Tonic UI MCP server supports **stdio**, **Streamable HTTP**, and **Server-Sent Events (SSE)**. The transport can be specified via the `--type` option. For HTTP-based transports, if the designated port is unavailable, the server will automatically bind to the next available port. The bind address is set with `--host` and defaults to `127.0.0.1`.

### stdio (default)

Run the server with stdio transport (default):
```bash
npx -y @tonic-ui/mcp --config /path/to/tonic-ui/tonic-ui-mcp.config.js
```

### Streamable HTTP

Run the server with Streamable HTTP transport:
```bash
npx -y @tonic-ui/mcp --config /path/to/tonic-ui/tonic-ui-mcp.config.js --type streamable-http --port 3000
```

Configuration for Streamable HTTP transport:
```json
{
  "mcpServers": {
    "tonic-ui": {
      "type": "streamable-http",
      "url": "http://127.0.0.1:3000/mcp"
    }
  }
}
```

### Server-Sent Events (SSE)

Run the server with SSE transport:
```bash
npx -y @tonic-ui/mcp --config /path/to/tonic-ui/tonic-ui-mcp.config.js --type sse --port 3000
```

Configuration for SSE transport:
```json
{
  "mcpServers": {
    "tonic-ui": {
      "type": "sse",
      "url": "http://127.0.0.1:3000/sse"
    }
  }
}
```

### Custom host

HTTP-based transports bind to `127.0.0.1` unless you set `--host`.

```bash
npx -y @tonic-ui/mcp --config /path/to/tonic-ui/tonic-ui-mcp.config.js --type streamable-http --host 0.0.0.0 --port 3000
```

| `--host` value | Result |
|---|---|
| `127.0.0.1` (default) | Reachable only from the same machine. |
| `localhost` | Resolves to the loopback address. |
| `0.0.0.0` | Reachable from every network interface. |
| `::1` or `[::1]` | IPv6 loopback. The bracketed form is normalized to `::1`. |

The printed endpoint URLs always use an address you can request, so `0.0.0.0` is shown as `http://127.0.0.1:<port>/mcp`.

> ⚠️ The MCP server has no authentication. A non-loopback host exposes the server to the network. Put it behind a firewall or a reverse proxy that adds authentication.

## Testing with MCP inspector

Use the [MCP inspector](https://modelcontextprotocol.io/docs/tools/inspector) to verify your setup:

1. Install the MCP Inspector globally:
    ```bash
    npm install -g @modelcontextprotocol/inspector
    ```

2. Launch the MCP Inspector:
    ```bash
    mcp-inspector
    ```

3. In the MCP Inspector UI, enter the following values for stdio transport:
   * Transport Type: `STDIO`
   * Command: `npx`
   * Arguments: `-y @tonic-ui/mcp --config /path/to/tonic-ui/tonic-ui-mcp.config.js`

## Customize configuration file

The Tonic UI MCP server requires a configuration file to specify the documentation packages it will serve. A sample `tonic-ui-mcp.config.js` file is included in the root directory of the Tonic UI repository.

```js
// tonic-ui-mcp.config.js
module.exports = {
  packages: [
    {
      // The name of the package.
      name: '@tonic-ui/react',

      // The version of the package.
      version: 'v3',

      // An absolute URL or file path to the LLMs documentation file.
      // Must be a valid `file://`, `http://`, or `https://` URL, or a local path.
      llms: '/path/to/tonic-ui/packages/react-docs/pages/llms.txt',

      // An absolute URL or file path pointing to the root directory of the documentation pages.
      // Valid values include `file://`, `http://`, or `https://` URLs, or a local path.
      // This is used to substitute `{{PAGE_BASE}}` placeholders in the LLMs documentation.
      pageBase: '/path/to/tonic-ui/packages/react-docs/pages/',
    }
  ]
};
```

The configuration file can be written in JavaScript (`.js`) or JSON (`.json`) format and must be specified via the `--config` command-line option when running the MCP server:

```bash
npx -y @tonic-ui/mcp --config /path/to/tonic-ui/tonic-ui-mcp.config.js
```
