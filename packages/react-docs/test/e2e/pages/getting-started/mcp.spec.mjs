import { expect, test } from '@playwright/test';

test('renders imported SVG components and serves public SVG images', { tag: '@docs' }, async ({ page }) => {
  await page.goto('./');
  const icon = page.getByRole('main').getByRole('img', { name: 'copilot', exact: true });
  await expect(icon).toBeVisible();
  await expect(icon.locator('path').first()).toBeVisible();
  const logo = page.locator('img[src*="/images/tonic-logo-"]:visible').first();
  await expect(logo).toBeVisible();
  await expect.poll(() => logo.evaluate(image => image.naturalWidth)).toBeGreaterThan(0);
});
