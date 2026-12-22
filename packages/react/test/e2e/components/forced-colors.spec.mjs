import { expect, test } from '@playwright/test';
import { visit } from '../helpers.mjs';
import { capture } from '../../../../../test/e2e/screenshots.mjs';

test.describe('Forced colors focus', { tag: ['@focus', '@keyboard', '@forced-colors'] }, () => {
  for (const colorMode of ['light', 'dark']) {
    test(`preserves keyboard focus in ${colorMode} mode`, async ({ page }) => {
      await page.emulateMedia({ forcedColors: 'active', colorScheme: colorMode });
      const scope = await visit(page, 'forced-colors', { colorMode });
      const targets = [
        [scope.getByRole('button', { name: 'Base' })],
        [scope.getByRole('button', { name: 'Solid' })],
        [scope.getByRole('button', { name: 'Ghost' })],
        [scope.getByRole('button', { name: 'Filter' })],
        [scope.getByRole('button', { name: 'Close' })],
        [scope.getByText('Tag', { exact: true })],
        [scope.getByRole('checkbox', { name: 'Unchecked' }), scope.getByRole('checkbox', { name: 'Unchecked' }).locator('xpath=following-sibling::*[1]')],
        [scope.getByRole('checkbox', { name: 'Checked', exact: true }), scope.getByRole('checkbox', { name: 'Checked', exact: true }).locator('xpath=following-sibling::*[1]')],
        [scope.getByRole('checkbox', { name: 'Mixed' }), scope.getByRole('checkbox', { name: 'Mixed' }).locator('xpath=following-sibling::*[1]')],
        [scope.getByRole('radio', { name: 'Radio' }), scope.getByRole('radio', { name: 'Radio' }).locator('xpath=following-sibling::*[1]')],
        [scope.getByRole('link', { name: 'Link' })],
      ];
      for (const [index, [target, outline = target]] of targets.entries()) {
        await page.keyboard.press('Tab');
        await expect(target).toBeFocused();
        await expect(outline).toHaveCSS('outline-style', 'solid');
        await expect(outline).toHaveCSS('outline-width', '2px');
        await expect(outline).toHaveCSS('outline-offset', index === targets.length - 1 ? '2px' : '-2px');
      }
      await capture(page, 'forced-colors', `focus-${colorMode}`, { colorMode: null, reason: 'Forced colors uses the system palette; the emulated mode is recorded in the fixture URL.' });
      for (const [target, outline = target] of targets.slice(0, -1).reverse()) {
        await page.keyboard.press('Shift+Tab');
        await expect(target).toBeFocused();
        await expect(outline).toHaveCSS('outline-style', 'solid');
      }
    });
  }
});
