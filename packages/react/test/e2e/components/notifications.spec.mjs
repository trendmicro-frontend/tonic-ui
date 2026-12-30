import { expect, test } from '@playwright/test';
import { captureColorModes } from '../../../../../test/e2e/screenshots.mjs';
import { events, visit } from '../helpers.mjs';

test.describe('Notification composition', { tag: '@notifications' }, () => {
  for (const width of [320, 480]) {
    test(`keeps explicit parts within a ${width}px container`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await captureColorModes(page, 'notifications', String(width), async colorMode => {
        const scope = await visit(page, 'notifications', { width: String(width), colorMode });
        await expect(scope.getByTestId('alert')).toBeVisible();
        await expect(scope.getByTestId('toast')).toBeVisible();
      });
      const scope = await visit(page, 'notifications', { width: String(width) });
      const alert = scope.getByTestId('alert');
      const toast = scope.getByTestId('toast');
      for (const root of [alert, toast]) {
        await expect(root).toBeVisible();
        const result = await root.evaluate(node => ({
          width: node.getBoundingClientRect().width,
          overflowing: node.scrollWidth > node.clientWidth,
        }));
        expect(result.width).toBeLessThanOrEqual(width + 1);
        expect(result.overflowing).toBe(false);
        await expect(root.getByRole('button', { name: 'Close' })).toBeVisible();
      }
      await expect(scope.getByTestId('plain').getByRole('button')).toHaveCount(0);
      await alert.getByRole('button', { name: 'Review' }).focus();
      await page.keyboard.press('Enter');
      expect(await events(scope, 'action')).toHaveLength(1);
      await expect(alert).toBeVisible();
      await page.keyboard.press('Tab');
      await expect(alert.getByRole('button', { name: 'Close' })).toBeFocused();
      await page.keyboard.press('Enter');
      await expect(alert).toHaveCount(0);
      await expect(scope.getByRole('button', { name: 'Show alert' })).toBeFocused();
      expect(await events(scope, 'close')).toHaveLength(1);
      await toast.getByRole('button', { name: 'Close' }).press('Enter');
      expect(await events(scope, 'toast-close')).toHaveLength(1);
    });
  }
});
