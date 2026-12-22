import { expect, test } from '@playwright/test';
import { visit } from '../helpers.mjs';
import { capture } from '../../../../../test/e2e/screenshots.mjs';

const bounds = group => group.getByRole('button').evaluateAll(buttons => buttons.map(button => {
  const { width, y } = button.getBoundingClientRect();
  return { width, y };
}));

test('equalWidth is independent of group width and preserves vertical layout', { tag: '@button-group' }, async ({ page }) => {
  const scope = await visit(page, 'button-group');
  const natural = await bounds(scope.getByTestId('natural'));
  expect(natural[1].width).toBeGreaterThan(natural[0].width);
  for (const id of ['equal', 'fixed', 'full', 'vertical']) {
    const group = scope.getByTestId(id);
    const [one, two] = await bounds(group);
    expect(Math.abs(one.width - two.width)).toBeLessThanOrEqual(1);
    if (id === 'vertical') {
      expect(two.y).toBeGreaterThan(one.y);
    } else {
      expect(one.y).toBe(two.y);
    }
    if (id === 'fixed') {
      await expect(group).toHaveCSS('width', '240px');
    }
    if (id === 'full') {
      await expect(group).toHaveCSS('width', '300px');
    }
  }
  const equal = scope.getByTestId('equal');
  const divider = equal.locator('[data-tonic="Divider"]');
  const dividerWidth = await divider.evaluate(element => element.getBoundingClientRect().width);
  expect(dividerWidth).toBeLessThanOrEqual(2);
  const equalWidth = await equal.evaluate(element => element.getBoundingClientRect().width);
  expect(equalWidth).toBeLessThan(240);
  const [, longer] = await bounds(equal);
  // Intrinsic equal-width groups must retain the longest button's natural width.
  expect(longer.width).toBeGreaterThanOrEqual(natural[1].width - 1);
  await capture(page, 'button-group', 'equal-width', { colorMode: null, reason: 'Geometry is independent of color mode.' });
});
