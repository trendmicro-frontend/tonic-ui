import { expect, test } from '@playwright/test';

test('shows Roo Code setup and loads the setup screenshot and public SVG logo under the docs base path', { tag: '@docs' }, async ({ page, baseURL }) => {
  await page.goto('./');

  const main = page.getByRole('main');
  await expect(main.getByRole('heading', { name: 'Roo Code', exact: true })).toBeVisible();
  const contents = page.locator('#toc');
  await expect(contents.getByRole('link', { name: 'Roo Code', exact: true })).toHaveAttribute('href', '#roo-code');

  const screenshot = main.getByRole('img', { name: 'Roo Code MCP Servers panel with the Edit Global MCP button' });
  await expect(screenshot).toBeVisible();
  await expect.poll(() => screenshot.evaluate(image => image.naturalWidth)).toBeGreaterThan(0);
  const screenshotURL = new URL(await screenshot.evaluate(image => image.currentSrc));
  expect(new URL('.', screenshotURL).href).toBe(new URL('../../_next/static/media/', baseURL).href);
  expect(screenshotURL.pathname).toMatch(/\/mcp-servers\.[^/]+\.png$/);

  const logo = page.locator('img[src*="/images/tonic-logo-"]:visible').first();
  await expect(logo).toBeVisible();
  const colorScheme = await page.locator('html').getAttribute('data-color-scheme');
  const logoURL = new URL(`../../images/tonic-logo-${colorScheme}.svg`, baseURL);
  await expect.poll(() => logo.evaluate(image => image.currentSrc)).toBe(logoURL.href);
  await expect.poll(() => logo.evaluate(image => image.naturalWidth)).toBeGreaterThan(0);
});
