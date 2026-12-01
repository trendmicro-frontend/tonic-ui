# Repository E2E

One entry point runs the repository's Playwright (Chromium) suites. Browser fixtures, tests, and server configurations live in each owning workspace's `test/e2e/`. Root `test/e2e/config.mjs` supplies common browser, reporting, and server defaults. See the [testing guide](../README.md) for unit, integration, and type-test ownership.

## Run

From the repository root, with workspace dependencies and Chromium available:

```bash
yarn build-public      # after install or workspace dependency changes
yarn test:e2e
```

The runner executes React development, React production, reference examples, then docs integrations. It stops on the first failed run and preserves its exit code. It does not install dependencies or browsers.

| Selection | Test ownership | Server |
| :-- | :-- | :-- |
| `react` | [`packages/react/test/e2e/`](../../packages/react/test/e2e/README.md): component behavior and shared scenarios | Current React sources, bundled in memory with esbuild |
| `examples` | `examples/cdn-with-local-fallback/test/e2e/`: reference application | Application production build and preview |
| `docs:demos` | [`packages/react-docs/test/e2e/demos/`](../../packages/react-docs/test/e2e/README.md): demo contracts | Production demo builds in the docs workspace's `.e2e/` |
| `docs:pages` | [`packages/react-docs/test/e2e/pages/`](../../packages/react-docs/test/e2e/README.md): documentation-page contracts | The Next.js docs dev server |
| `docs` | Both docs configs, run one after the other | Demo preview, then the docs dev server |

```bash
yarn test:e2e react
yarn test:e2e examples
yarn test:e2e docs        # docs:demos then docs:pages
yarn test:e2e docs:pages
yarn test:e2e all         # explicit equivalent of yarn test:e2e
```

React runs the same contracts against both build modes: development warnings are present only in development; production behavior is exercised with the production React runtime. To run one mode:

```bash
E2E_NODE_ENV=development yarn test:e2e react
E2E_NODE_ENV=production yarn test:e2e react
```

## Filter with Playwright

Choose the owning suite first. Remaining arguments go directly to Playwright; the runner has no custom test-filter language.

```bash
yarn test:e2e react --grep @menu
yarn test:e2e react --grep @interact-outside
yarn test:e2e react --grep '(?=.*@drawer)(?=.*@interact-outside)'
yarn test:e2e react --grep '@menu|@popover'
yarn test:e2e react --grep @interact-outside --grep-invert @touch
yarn test:e2e react components/popper.spec.mjs
yarn test:e2e docs --project mfe-wujie
yarn test:e2e docs --grep @drawer
yarn test:e2e examples --grep 'falls back'
yarn test:e2e --list
```

`--grep` is Playwright's native regular-expression filter. It matches a space-separated string containing the project name, spec filename, describe titles, test title, and declared tags—not only tags. Patterns are substring matches unless anchored. Quote expressions that contain shell operators such as `|`, parentheses, or spaces.

| Tag kind | Values | Selects |
| :-- | :-- | :-- |
| Component | `@menu`, `@popover`, `@modal`, `@drawer`, `@dropdown`, `@autocomplete`, `@date-picker`, `@date-calendar`, `@input-control`, `@tooltip`, `@overflow-tooltip`, `@popper`, `@color-mode`, `@table`, `@resize-handle`, `@scrollbar`, `@collapse`, `@grow` | One component's coverage |
| Scenario | `@interact-outside`, `@lifecycle`, `@focus`, `@keyboard`, `@portal`, `@deprecation`, `@positioning`, `@hover`, `@geometry`, `@scroll`, `@observers`, `@media`, `@transition` | One behavior across components |
| Input or boundary | `@boundary`, `@environment`, `@touch`, `@example`, `@cdn`, `@docs`, `@integration`, `@module-federation`, `@wujie` | Native input, layout, application, or environment boundary |

A test inherits tags from its enclosing `describe` groups and can carry several tags. Use `|` for OR, lookaheads such as `(?=.*@drawer)(?=.*@interact-outside)` for AND, and `--grep-invert` to exclude matches. The contract behind each component tag is in the [React component guide](../../packages/react/test/e2e/README.md).

Use `--list` with any filter to inspect selected tests without starting servers or running tests. For example: `yarn test:e2e react --grep @menu --list`. React lists both modes by default; set `E2E_NODE_ENV=development` to list once.

Always put the suite before a spec path. Without a suite, the runner treats the first non-option argument as a suite name. With no suite or with `all`, Playwright arguments apply separately to every suite and React mode. A filter or project that does not exist in one suite fails that run and stops the runner before later suites; narrow to the owning suite first.

Do not create a project per component or duplicate a spec merely to support another filter. Projects represent separate application/server targets; React component selection is tag-based.

## Layout and extension

- `test/e2e/run.mjs`: suite selection and development/production execution.
- `test/e2e/config.mjs`: shared Playwright defaults and real server construction.
- `examples/cdn-with-local-fallback/test/e2e/playwright.config.mjs` and its `index.mjs`: reference-app target, native `testMatch` patterns, build, and preview commands.
- `examples/cdn-with-local-fallback/test/e2e/helpers.mjs`: example-specific CDN network controls.
- `packages/react/test/e2e/scenarios/`: reusable browser contracts across components.
- `packages/react/test/e2e/components/`: component-specific browser contracts.
- `packages/react/test/e2e/fixtures/components/`: small real-component fixtures, separate from browser actions and assertions.
- `packages/react-docs/test/e2e/demos/` and `pages/`: docs demo integrations, documentation-page contracts, and search tests. Actual demo sources remain in `packages/react-docs/` and `examples/`.

All configs use native Playwright `testMatch` patterns, so adding a spec under an existing target does not require another npm script. Add another application target and server only when it needs a different runtime or origin.

## Servers and network

Servers start automatically. Do not start them manually for test runs. `E2E_HOST` defaults to `127.0.0.1`; `E2E_PORT=0` selects an available port for the example and demo previews. A nonzero port requests a fixed port:

```bash
E2E_HOST=localhost E2E_PORT=4280 yarn test:e2e examples
```

In the examples suite, a fixed `E2E_PORT` is the first target's port; later targets use consecutive ports (`E2E_PORT + index`). Docs demos share one preview server. Docs pages use a Next.js dev server on port 3129, configurable with `E2E_PAGES_PORT`.

The shared factory joins build and preview commands with `&&`, so preview starts only after a successful build. The example and docs CDN scenarios use real `esm.sh` / `raw.esm.sh` URLs and require network access. Their local/outage browser cases block or avoid CDN requests, but builds can still retrieve CDN metadata. React component fixtures use no CDN.

## Reports and debugging

Console-only output is the default. Traces, screenshots, and videos are disabled; no last-run state is retained.

```bash
E2E_REPORTS=1 yarn test:e2e react        # HTML report + failure traces
E2E_SCREENSHOTS=1 yarn test:e2e react    # one screenshot per test, kept for every test
DEBUG=pw:webserver yarn test:e2e docs
```

`E2E_REPORTS=1` alone still captures no screenshots — it only adds the HTML report and failure traces. `E2E_SCREENSHOTS=1` keeps failure screenshots and enables the named captures from `test/e2e/screenshots.mjs`, which is the shared entry point for every suite.

```
.e2e/screenshots/<scenario>/<case>/
  screenshot.light.png   # mode-dependent case
  screenshot.dark.png
  screenshot.png         # case with no colour-mode variant
  manifest.json          # scenario, case, modeDependent, reason, shots (mode, artifact, fixture url)
```

Names follow `<artifact>.<variant>.png`: the name describes the picture, not the reason only one picture exists. Use `captureColorModes(page, scenario, case, prepare)` for anything whose appearance changes with the colour mode — `prepare(colorMode)` reloads the fixture with `?colorMode=light|dark` and leaves the page in the state to capture. Use `capture(page, scenario, case, { colorMode, reason })` for a single shot; a case with no variant must pass `reason`, so the manifest says why the colour mode does not change it. Every dimension that changes the pixels — colour mode, document/shadow/iframe host, backdrop — must appear in `<scenario>` or `<case>`, because the file name is the identity of the shot. Development and production runs share one directory, so the last run owns it, like the report directory. Playwright's own failure screenshots stay under `.e2e/test-results/`.

File mode writes `.e2e/playwright-report/` and `.e2e/test-results/` relative to the owning workspace. Traces are retained only for failures. Development and production use the same React report directory; the most recent run owns that report. The runner stops before a failing run can be overwritten by the next mode.

Branch, pull request, and tag CI install Chromium and run `yarn test:e2e` in a separate test step.

`--last-failed` has no saved state in either mode. Existing HTML reports are not deleted by changing output mode. Builds still write their own generated application assets. `DEBUG=pw:webserver,pw:api` adds server and browser-action diagnostics without enabling retained artifacts.
