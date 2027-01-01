import { expect, test } from '@playwright/test';
import { captureColorModes } from '../../../../../../test/e2e/screenshots.mjs';

test('shows the SVG drag handle and moves a selected endpoint to another tree node', { tag: '@docs' }, async ({ page }) => {
  await page.goto('./');
  const main = page.getByRole('main');
  const tree = main.getByRole('tree', { name: 'dnd', exact: true });
  const target = tree.getByText('Node 29', { exact: true });
  const endpoint = page.getByText('Endpoint 1_1', { exact: true });
  const row = main.getByRole('row').filter({ has: endpoint });
  const checkbox = row.getByRole('checkbox');
  await checkbox.press('Space');
  await expect(checkbox).toBeChecked();
  const handle = row.locator('svg[alt="draggable"]');
  await expect(handle).toBeVisible();
  await expect(handle).toHaveAttribute('aria-hidden', 'true');
  await expect(handle).toHaveAttribute('fill', 'currentColor');
  await expect(handle).toHaveCSS('width', '8px');
  await expect(handle).toHaveCSS('height', '16px');
  await expect(handle.locator('circle')).toHaveCount(8);

  await captureColorModes(page, 'components-tree', 'selected-endpoint', async (mode) => {
    const root = page.locator('html');
    if (await root.getAttribute('data-color-scheme') !== mode) {
      await page.getByTitle('Toggle color mode').click();
    }
    await expect(root).toHaveAttribute('data-color-scheme', mode);
    await handle.scrollIntoViewIfNeeded();
  });

  await handle.dragTo(target);
  await expect(endpoint).toHaveCount(0);
  await target.click();
  await expect(endpoint).toBeVisible();
});
