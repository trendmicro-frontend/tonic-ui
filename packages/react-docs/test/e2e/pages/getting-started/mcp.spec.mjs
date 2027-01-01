import { expect, test } from '@playwright/test';

test('renders the inline Copilot icon and loads the public SVG logo under the docs base path', { tag: '@docs' }, async ({ page, baseURL }) => {
  await page.goto('./');
  const icon = page.getByRole('main').getByRole('img', { name: 'copilot', exact: true });
  await expect(icon).toBeVisible();
  await expect(icon).toHaveAttribute('width', '16');
  await expect(icon).toHaveAttribute('height', '16');
  await expect(icon).toHaveAttribute('fill', 'currentColor');
  await expect(icon).toHaveCSS('vertical-align', 'text-bottom');
  await expect(icon.locator('path')).toHaveCount(2);

  const logo = page.locator('img[src*="/images/tonic-logo-"]:visible').first();
  await expect(logo).toBeVisible();
  const colorScheme = await page.locator('html').getAttribute('data-color-scheme');
  const logoURL = new URL(`../../images/tonic-logo-${colorScheme}.svg`, baseURL);
  await expect.poll(() => logo.evaluate(image => image.currentSrc)).toBe(logoURL.href);
  await expect.poll(() => logo.evaluate(image => image.naturalWidth)).toBeGreaterThan(0);
});
