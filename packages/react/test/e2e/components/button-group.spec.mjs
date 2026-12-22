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
  const equalWidth = await equal.evaluate(element => element.getBoundingClientRect().width);
  expect(equalWidth).toBeLessThan(240);
  const [, longer] = await bounds(equal);
  // Intrinsic equal-width groups must retain the longest button's natural width.
  expect(longer.width).toBeGreaterThanOrEqual(natural[1].width - 1);
  await capture(page, 'button-group', 'equal-width', { colorMode: null, reason: 'Geometry is independent of color mode.' });
});

for (const orientation of ['horizontal', 'vertical']) {
  test(`${orientation} button spacing, corners and separators`, { tag: '@button-group' }, async ({ page }) => {
    const scope = await visit(page, 'button-group');
    const vertical = orientation === 'vertical';
    for (const layout of ['joined', 'compact', 'separate']) {
      const id = layout === 'joined' ? (vertical ? 'vertical' : 'equal') : `${layout}-${orientation}`;
      const buttons = scope.getByTestId(id).getByRole('button');
      const [a, b] = await buttons.evaluateAll(elements => elements.map(element => element.getBoundingClientRect().toJSON()));
      expect(a.width).toBeCloseTo(b.width, 0);
      const gap = vertical ? b.top - a.bottom : b.left - a.right;
      const first = buttons.first();
      const last = buttons.last();
      const outer = await first.evaluate(element => getComputedStyle(element).borderTopLeftRadius);
      expect(parseFloat(outer)).toBeGreaterThan(0);
      await expect(last).toHaveCSS('border-bottom-right-radius', outer);
      const inner = await last.evaluate(element => getComputedStyle(element).borderTopLeftRadius);
      await expect(first).toHaveCSS('border-bottom-right-radius', inner);
      await expect(first).toHaveCSS(vertical ? 'border-bottom-left-radius' : 'border-top-right-radius', inner);
      await expect(last).toHaveCSS(vertical ? 'border-top-right-radius' : 'border-bottom-left-radius', inner);
      const edge = vertical ? 'border-block-start' : 'border-inline-start';
      if (layout === 'joined') {
        expect(gap).toBe(0);
        expect(inner).toBe('0px');
        await expect(last).toHaveCSS(`${edge}-style`, 'solid');
        await expect(last).toHaveCSS(`${edge}-width`, '1px');
        await expect(last).not.toHaveCSS(`${edge}-color`, 'rgba(0, 0, 0, 0)');
      } else {
        await expect(last).toHaveCSS(`${edge}-color`, 'rgba(0, 0, 0, 0)');
        if (layout === 'compact') {
          expect(gap).toBeGreaterThan(0);
          expect(gap).toBeLessThan(8);
          expect(parseFloat(inner)).toBeGreaterThan(0);
          expect(parseFloat(inner)).toBeLessThan(parseFloat(outer));
        } else {
          expect(gap).toBe(8);
          expect(inner).toBe(outer);
        }
      }
    }
  });
}
