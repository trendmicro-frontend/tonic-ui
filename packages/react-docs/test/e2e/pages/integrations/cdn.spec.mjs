// Documentation page contract: the overview links point at the configuration
// sections, each section carries an entry URL and an import map, and the
// measured-cost panel opens a grouped request list.
// Runs against the real docs server started by playwright.config.mjs.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { test, expect } from '@playwright/test';

// packages/react-docs/test/e2e/pages/integrations -> repository root
const REPOSITORY_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../../../..');

const CONFIGURATIONS = [
  { id: 'use-esmsh-with-standalone', provider: 'esm.sh' },
  { id: 'use-jsdelivr-with-esm', provider: 'jsDelivr' },
  { id: 'load-diststandalone-through-rawesmsh', provider: 'esm.sh' },
  { id: 'load-diststandalone-through-jsdelivr', provider: 'jsDelivr' },
  { id: 'use-self-hosted-cdn-for-react-and-diststandalone', provider: 'Self-hosted' },
  { id: 'use-your-applications-bundler', provider: 'Self-hosted', bundled: true },
];

// Search all lists in Overview, but not lists after the next section heading.
const overviewLink = (page, id) => page.locator(`#overview ~ ul:not(#overview ~ h2 ~ ul) a[href="#${id}"]`);

test.describe('integrations/cdn', { tag: ['@docs', '@integration', '@cdn'] }, () => {
  test.beforeEach(async ({ page }) => {
    const response = await page.goto('./');
    expect(response?.ok(), `CDN docs page returned ${response?.status() ?? 'no response'}`).toBe(true);
  });

  test('every overview link resolves to its configuration section', async ({ page }) => {
    for (const { id } of CONFIGURATIONS) {
      const link = overviewLink(page, id);
      await expect(link).toHaveCount(1);
      await expect(page.locator(`#${id}`)).toHaveText(await link.innerText());
    }
  });

  test('the contents panel lists each configuration beside Configurations', async ({ page }) => {
    // The panel is hidden below lg (64rem); check its generated structure
    // regardless of the viewport.
    await expect(page.locator('#toc a[href="#configurations"]')).toHaveCount(1);

    // Depth is the number of nested <ul> ancestors inside the panel, so an item
    // at the same depth as Configurations is its sibling, not its child.
    const depths = await page.evaluate(() => {
      const toc = document.getElementById('toc');
      const result = {};

      toc.querySelectorAll('a[href^="#"]').forEach((link) => {
        let depth = 0;
        for (let node = link.parentElement; node && node !== toc; node = node.parentElement) {
          if (node.tagName === 'UL') {
            depth += 1;
          }
        }
        result[link.getAttribute('href').slice(1)] = depth;
      });

      return result;
    });

    const configurationDepth = depths['configurations'];
    CONFIGURATIONS.forEach(({ id }) => {
      expect(depths[id], `#${id} must be beside Configurations`).toBe(configurationDepth);
    });

    // Top-level sections share the panel's first depth.
    expect(depths['troubleshooting']).toBe(depths['loading-strategies']);
  });

  test('clicking an overview link scrolls to that configuration', async ({ page }) => {
    const { id } = CONFIGURATIONS[4];
    await overviewLink(page, id).click();
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    // The docs site scrolls smoothly, so wait for the heading to settle.
    await page.waitForFunction(
      (selector) => {
        const heading = document.querySelector(selector);
        if (!heading) {
          return false;
        }
        const top = heading.getBoundingClientRect().top;
        return top > -20 && top < 400;
      },
      `#${id}`,
      { timeout: 15_000 },
    );
  });

  test('each configuration carries one import map with the library entry', async ({ page }) => {
    // The app renders its page content after its initial color mode is known, so
    // wait for the import-map blocks before reading every `pre` in one shot.
    await expect(page.locator('pre', { hasText: 'importmap' })).toHaveCount(5);

    const blocks = await page.locator('pre').evaluateAll(nodes => (
      nodes.map(node => node.innerText)
    ));
    const maps = blocks.filter(text => text.includes('importmap'));
    const scriptTags = blocks.filter(text => text.includes('type="module"') && text.includes('src='));
    const bareUrls = blocks.filter(text => /^https?:\/\/\S+$/.test(text.trim()));

    // Five CDN configurations: the entry is the `@tonic-ui/react` key of the map.
    expect(maps).toHaveLength(5);
    maps.forEach(map => expect(map).toContain('@tonic-ui/react'));

    // The bundler configuration loads its built entry instead, and no section
    // keeps a separate entry-URL block.
    expect(scriptTags).toHaveLength(1);
    expect(bareUrls).toHaveLength(0);
  });

  test('the mermaid code block renders the fallback sequence', async ({ page }) => {
    // The sequence type is loaded on demand, so this also covers `pele/lazy`.
    const sequence = page.locator('svg.pele-sequence');
    await expect(sequence).toHaveCount(1);
    await expect(sequence).toContainText('probe react, react-dom, @tonic-ui/react');
    await expect(sequence).toContainText('fails or times out');
  });

  test('the AI prompt is copyable', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    const prompt = page.locator('pre', { hasText: 'Integrate CDN-first loading' }).first();
    await prompt.scrollIntoViewIfNeeded();
    await prompt.locator('xpath=../../button').first().click();

    const text = await page.evaluate(() => navigator.clipboard.readText());
    expect(text).toContain('git clone --depth 1');
    expect(text).toContain('examples/cdn-with-local-fallback');
    expect(text).toContain('?__local=react,react-dom,@tonic-ui/react');
  });

  test('requests info opens a grouped popover and filters it', async ({ page }) => {
    await page.getByRole('button', { name: /^Show the \d+ JavaScript requests$/ }).first().click();

    const popover = page.locator('[role="dialog"]').filter({ hasText: /^Requests \(\d+\)/ }).first();
    await expect(popover).toBeVisible();
    await expect(popover.getByRole('button', { name: /^All \(\d+\)$/ })).toHaveAttribute('aria-pressed', 'true');

    await popover.getByRole('button', { name: /^React \(\d+\)$/ }).click();
    await expect(popover.getByRole('button', { name: /^React \(\d+\)$/ })).toHaveAttribute('aria-pressed', 'true');
    await expect(popover.getByRole('button', { name: /^Emotion \(\d+\)$/ })).toHaveAttribute('aria-pressed', 'false');

    await popover.getByRole('button', { name: /^Emotion \(\d+\)$/ }).click();
    await expect(popover.getByText(/@emotion\//).first()).toBeVisible();
  });

  test('the measurement panel lists each configuration with its provider and counts', async ({ page }) => {
    const headings = page.locator(CONFIGURATIONS.map(({ id }) => `#${id}`).join(', '));
    await expect(headings).toHaveCount(CONFIGURATIONS.length);
    const sections = await headings.evaluateAll(nodes => nodes.map(node => ({
      id: node.id,
      title: node.innerText.trim(),
    })));

    const rows = page.getByTestId('measurement-row');
    await expect(rows).toHaveCount(sections.length);
    for (const [index, { id, title }] of sections.entries()) {
      const { provider, bundled } = CONFIGURATIONS.find(config => config.id === id);
      const row = rows.nth(index);
      await expect(row, `panel row for #${id}`).toContainText(title);
      await expect(row.getByTestId('measurement-provider')).toHaveText(provider);
      if (bundled) {
        await expect(row).toContainText('App bundle');
        await expect(row).not.toContainText(/React: \d+/);
      } else {
        await expect(row).toContainText(/React: \d+ \| Emotion: \d+ \| Tonic UI: \d+ \| Others: \d+/);
        await expect(row).not.toContainText('App bundle');
      }
    }
  });

  test('every linked repository file exists', async ({ page }) => {
    // The app renders its page content after its initial color mode is known.
    // Wait for the last section before collecting every repository link.
    await expect(page.getByRole('heading', { name: 'Troubleshooting', level: 2 })).toBeVisible();

    const hrefs = await page
      .locator('a[href^="https://github.com/trendmicro-frontend/tonic-ui/"]')
      .evaluateAll((nodes) => nodes.map((node) => node.getAttribute('href')));

    const checked = new Set();
    for (const href of hrefs) {
      const match = href.match(
        /^https:\/\/github\.com\/trendmicro-frontend\/tonic-ui\/(?:blob|tree)\/main\/(.+?)(?:#.*)?$/,
      );
      if (!match) {
        continue;
      }
      const target = path.join(REPOSITORY_ROOT, decodeURIComponent(match[1]));
      expect(fs.existsSync(target), `missing repository path for ${href}`).toBe(true);
      checked.add(href);
    }
    expect(checked.size).toBeGreaterThan(0);
  });
});
