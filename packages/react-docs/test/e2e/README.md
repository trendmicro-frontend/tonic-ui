# Docs E2E

Playwright (Chromium) coverage owned by `@tonic-ui/react-docs`. Scenarios cover the CDN runtime inspector, Module Federation, and Wujie demos, plus documentation-page and search contracts.

## Run

From the repository root, with workspace dependency builds and Chromium available:

```bash
yarn test:e2e docs            # both configs, one after the other
yarn test:e2e docs:demos      # demo contracts only
yarn test:e2e docs:pages      # documentation-page contracts only
yarn test:e2e docs:demos --project mfe-wujie
yarn test:e2e docs:pages --project integrations/cdn
yarn test:e2e docs:demos --grep @drawer
yarn test:e2e docs:pages --list
```

The workspace alias uses the same repository runner:

```bash
yarn workspace @tonic-ui/react-docs test:e2e
```

The demo config builds the real demo applications into `.e2e/site/demos/`, then starts their production Vite preview. Build commands must succeed before preview starts. Remote modules and sub-apps use the configured origin. Do not start a server manually.

Documentation-page specs use the Next.js dev server started by `pages/playwright.config.mjs` on port 3129 (`E2E_PAGES_PORT` overrides it). The config regenerates template-based docs pages before building the search index in `.e2e/search/`, so it works on a fresh checkout without a production docs build. Its `.e2e/next/` output is separate from the `.next/` directory used by a developer's `yarn dev`. Demo builds are not needed.

To test an existing production export in `dist/`, set `E2E_PAGES_PREBUILT=1`. Set `TONIC_UI_REACT_DOCS_BASE_PATH` to the base path used to build the export. CI uses this mode with the export from its build job.

CDN-first scenarios need network access. Local-only and outage scenarios control browser CDN requests, but the demo build can still retrieve CDN metadata.

## Ownership and extension

Two folders, two Playwright configs, so a project name only has to be unique inside its kind:

| Folder | Kind | Config | Server |
| :--- | :--- | :--- | :--- |
| `demos/` | reference apps built into the docs site | `demos/playwright.config.mjs` | demo builds + Vite preview |
| `pages/` | documentation pages and search | `pages/playwright.config.mjs` | Next.js dev server or prebuilt static export |

- `demos/*.spec.mjs`: one spec per demo. `demos/index.mjs` lists build commands and `/demos/…` paths explicitly. Project names follow the example folder, e.g. `cdn-with-local-fallback`.
- `pages/**/*.spec.mjs`: documentation contracts discovered by `pages/index.mjs`. Page-specific specs mirror their route: `pages/<route>.spec.mjs` covers `packages/react-docs/pages/<route>/index.page.mdx` and becomes project `<route>` served from `/<route>/`. The cross-page `search.spec.mjs` is an exception: its `search` project tests search from other documentation pages.
- `demos/index.mjs` and `pages/index.mjs`: target definitions consumed by their config. Adding a page spec automatically derives its project name, `testMatch`, and base URL from its path.
- `demos/playwright.config.mjs` and `pages/playwright.config.mjs`: real server definitions and per-target base URLs, using the shared `test/e2e/config.mjs` factory.

Use native tags for components and scenarios where they describe the actual integration. Both micro-frontend suites carry `@drawer` and `@portal`; Wujie also carries `@lifecycle`. Use `@wujie` and `@module-federation` to select the integration boundary.

Future documentation-page contracts go under `pages/`, mirroring the route they test. Do not force them through the demo preview, copy the React fixture server, or add an unused Next.js harness in advance.

See the [repository E2E guide](../../../../test/e2e/README.md) for suite selection, host/port overrides, console/file output, and debug settings. Report paths are relative to `packages/react-docs/`; no CI job is added.
