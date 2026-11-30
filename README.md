# Tonic UI

[![contributors](https://img.shields.io/github/contributors/trendmicro-frontend/tonic-ui)](https://img.shields.io/github/contributors/trendmicro-frontend/tonic-ui)
[![codecov](https://codecov.io/gh/trendmicro-frontend/tonic-ui/branch/main/graph/badge.svg?token=4HP1CSU87C)](https://codecov.io/gh/trendmicro-frontend/tonic-ui)
[![downloads](https://img.shields.io/npm/dm/@tonic-ui/react.svg?style=flat)](https://img.shields.io/npm/dm/@tonic-ui/react.svg?style=flat)
[![last commit](https://badgen.net/github/last-commit/trendmicro-frontend/tonic-ui)](https://badgen.net/github/last-commit/trendmicro-frontend/tonic-ui)
[![stars](https://badgen.net/github/stars/trendmicro-frontend/tonic-ui)](https://badgen.net/github/stars/trendmicro-frontend/tonic-ui)

Tonic UI is a UI component library for React, built with Emotion and Styled System. It is designed to be easy to use and easy to customize.

## Documentation

Version | Link
:-- | :--
v3 (current) | https://trendmicro-frontend.github.io/tonic-ui-docs/v3/
v2 | https://trendmicro-frontend.github.io/tonic-ui/react/v2/
v1 | https://trendmicro-frontend.github.io/tonic-ui/react/v1/

## Features

* A unified color theme provider that can easily switch between dark and light mode
* Low barriers to customize UI components using building block components
* A standarized [styled system](https://github.com/trendmicro-frontend/tonic-ui/tree/main/packages/styled-system) and [theme](https://github.com/trendmicro-frontend/tonic-ui/tree/main/packages/theme)

## AI skills marketplace

The [Tonic UI skills catalog](internal/skills/README.md) separates nine repository
contributor skills in `internal/skills/` from three independently installable application
plugins in `plugins/`: `tonic-ui-dev`, `tonic-ui-tokens`, and `tonic-ui-upgrade`.
The `tonic-ui` marketplace exposes these plugins to Claude Code, Codex, and omp.
For native repository discovery, `.agents/skills/` and `.claude/skills/` contain
relative symlink adapters to the contributor skills in `internal/skills/`, not separate
copies. MCP is optional.

## Contributing

If you're interested in contributing to Tonic UI, check out the [contribution guide](https://trendmicro-frontend.github.io/tonic-ui-docs/v3/contributing).

## License

MIT
