// cdn-with-local-fallback example: verify forced-local, CDN-first, and outage
// startup paths. Assert selected sources only after the final document mounts.
// The @tonic-ui/react group's CDN source prefers the published standalone artifact,
// served raw from the published npm tarball; when the installed package
// predates it, the build probes the published URL and selects the esm.sh
// build instead.

import { test, expect } from '@playwright/test';
import { blockCdn } from './helpers.mjs';

function captureInvalidHookErrors(page) {
  const errors = [];
  page.on('console', message => {
    if (message.type() === 'error' && /invalid hook call/i.test(message.text())) {
      errors.push(message.text());
    }
  });
  page.on('pageerror', error => {
    if (/invalid hook call/i.test(error.message)) {
      errors.push(error.message);
    }
  });
  return errors;
}

async function expectLocalBundleNotLoaded(page, group) {
  const manifest = await (await page.request.get('/runtime-manifest.json')).json();
  const localUrl = new URL(manifest.groups[group].local.imports[group], page.url()).href;
  const resources = await page.evaluate(() => performance.getEntriesByType('resource').map(entry => entry.name));
  expect(resources).not.toContain(localUrl);
}

test.describe('cdn-with-local-fallback', { tag: ['@example', '@cdn'] }, () => {
  // The @tonic-ui/react group's source may resolve to its local candidate when
  // the published tarball lacks the standalone artifact: the raw.esm.sh file
  // 404s and the family falls back to local by design. The React and React
  // DOM families always resolve from esm.sh. The test therefore pins its
  // @tonic-ui/react expectation to the manifest's CDN candidate, probed before
  // the page load.
  async function tonicUiReactCdnAvailable(request) {
    const manifest = await (await request.get('/runtime-manifest.json')).json();
    const url = manifest.groups['@tonic-ui/react'].cdn.imports['@tonic-ui/react'];
    return (await request.get(url)).ok();
  }

  test('shows a terminal startup error when the runtime manifest returns 404', async ({ page }) => {
    let manifestRequests = 0;
    await page.route('**/runtime-manifest.json', route => {
      manifestRequests++;
      return route.fulfill({ status: 404 });
    });
    await page.goto('/');
    await expect(page.getByRole('alert')).toBeVisible();
    await expect(page.locator('#runtime-loading')).toBeHidden();
    await expect(page.locator('body')).toHaveAttribute('data-stage', 'error');
    await expect(page).toHaveURL(/\/$/);
    expect(manifestRequests).toBe(1);
  });

  for (const [failed, other] of [['react', 'react-dom'], ['react-dom', 'react']]) {
    test(`keeps CDN ${other} when only ${failed} falls back`, async ({ page }) => {
      const hookErrors = captureInvalidHookErrors(page);
      const cdnUrl = new RegExp(`https://(?:raw\\.)?esm\\.sh/${failed}@`);
      await page.route(cdnUrl, route => route.abort());
      await page.goto('/?__local=@tonic-ui/react');
      await page.waitForURL(url => url.searchParams.get('__failed') === failed);
      await expect(page.locator('body')).toHaveAttribute('data-stage', 'mounted');
      await expect(page.locator('body')).toHaveAttribute(`data-${failed}`, 'local');
      await expect(page.locator('body')).toHaveAttribute(`data-${other}`, 'cdn');
      await expect(page.getByTestId('demo-box')).toHaveCSS('padding-top', '16px');
      expect(hookErrors).toEqual([]);
      await expectLocalBundleNotLoaded(page, other);
    });
  }

  test('mounts from the local runtime when forced', async ({ page }) => {
    await page.goto('/?__local=react,react-dom,@tonic-ui/react');
    await expect(page.locator('body[data-stage="mounted"]')).toHaveCount(1);
    await expect(page.locator('body[data-react="local"]')).toHaveCount(1);
    await expect(page.locator('body[data-react-dom="local"]')).toHaveCount(1);
    await expect(page.locator('body[data-tonic-ui-react="local"]')).toHaveCount(1);
    await expect(page.getByRole('heading', { name: 'Demo app' })).toBeVisible();
  });

  test('mounts from the CDN runtime', async ({ page, request }) => {
    const tonicUiReactAvailable = await tonicUiReactCdnAvailable(request);
    await page.goto('/');
    // Wait for the mounted document so the dataset assertions observe the
    // family sources the app actually ran on, not the initial selection.
    await expect(page.locator('body[data-stage="mounted"]')).toHaveCount(1);
    await expect(page.getByRole('heading', { name: 'Demo app' })).toBeVisible();
    await expect(page.locator('body[data-react="cdn"]')).toHaveCount(1);
    await expect(page.locator('body[data-react-dom="cdn"]')).toHaveCount(1);
    await expect(page.locator(`body[data-tonic-ui-react="${tonicUiReactAvailable ? 'cdn' : 'local'}"]`)).toHaveCount(1);
    if (!tonicUiReactAvailable) {
      // The fallback reload records the failed family in the URL.
      expect(page.url()).toContain('__failed=');
    }
  });

  // The integration prompt on the docs page states three acceptance checks; this
  // test runs them against the reference application.
  test('meets the integration prompt acceptance checks', async ({ page }) => {
    const hookErrors = [];
    page.on('console', (message) => {
      if (/Invalid hook call|Cannot read properties of null/.test(message.text())) {
        hookErrors.push(message.text());
      }
    });

    await page.goto('/');
    await expect(page.locator('body[data-stage="mounted"]')).toHaveCount(1);

    const padding = await page.locator('[data-testid="demo-box"]').evaluate((node) => {
      const style = getComputedStyle(node);
      return { top: style.paddingTop, left: style.paddingLeft };
    });
    // `p="4x"` is 16px; the demo box overrides only the bottom edge.
    expect(padding).toEqual({ top: '16px', left: '16px' });
    expect(hookErrors).toEqual([]);
  });

  test('falls back to local when the CDN fails', async ({ page }) => {
    await blockCdn(page);
    await page.goto('/');
    // The bootstrap discards the failed realm and reloads with local forced.
    await page.waitForURL(url => url.searchParams.get('__local') === 'react,react-dom,@tonic-ui/react');
    expect(new URL(page.url()).searchParams.get('__failed').split(',')).toContain('@tonic-ui/react');
    await expect(page.locator('body[data-stage="mounted"]')).toHaveCount(1);
    await expect(page.locator('body[data-react="local"]')).toHaveCount(1);
    await expect(page.locator('body[data-react-dom="local"]')).toHaveCount(1);
    await expect(page.locator('body[data-tonic-ui-react="local"]')).toHaveCount(1);
    await expect(page.getByRole('heading', { name: 'Demo app' })).toBeVisible();
  });
});
