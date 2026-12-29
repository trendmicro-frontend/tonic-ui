import { expect, test } from '@playwright/test';
import { visit } from '../helpers.mjs';
import { capture } from '../../../../../test/e2e/screenshots.mjs';

// Compare every divider pixel, including both corners, with the outer border.
const expectJoinedEdge = async (control, vertical, first) => {
  const clip = await control.evaluate(node => {
    const rect = node.getBoundingClientRect();
    const x = Math.round(rect.left);
    const y = Math.round(rect.top);
    return { x, y, width: Math.round(rect.right) - x, height: Math.round(rect.bottom) - y };
  });
  const page = control.page();
  const png = await page.screenshot({ clip, animations: 'disabled', scale: 'css' });
  const { outer, seam } = await page.evaluate(async ({ image, vertical, first }) => {
    const bitmap = await createImageBitmap(await (await fetch(`data:image/png;base64,${image}`)).blob());
    const { width, height } = bitmap;
    const ctx = new OffscreenCanvas(width, height).getContext('2d');
    ctx.drawImage(bitmap, 0, 0);
    bitmap.close();
    const border = vertical
      ? ctx.getImageData(0, Math.floor(height / 2), 1, 1)
      : ctx.getImageData(Math.floor(width / 2), 0, 1, 1);
    const strip = vertical
      ? ctx.getImageData(0, first ? height - 1 : 0, width, 1)
      : ctx.getImageData(first ? width - 1 : 0, 0, 1, height);
    return {
      outer: new Uint32Array(border.data.buffer)[0],
      seam: [...new Set(new Uint32Array(strip.data.buffer))],
    };
  }, { image: png.toString('base64'), vertical, first });
  expect(seam).toEqual([outer]);
};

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
      expect([one.width, two.width]).toEqual([120, 120]);
      const buttons = group.getByRole('button');
      await expect(buttons.first()).not.toHaveCSS('border-right-color', 'rgba(0, 0, 0, 0)');
      await expect(buttons.last()).toHaveCSS('border-left-color', 'rgba(0, 0, 0, 0)');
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

test('joined pagination keeps custom padding and both button positions during keyboard navigation', { tag: ['@button-group', '@focus'] }, async ({ page }) => {
  const scope = await visit(page, 'button-group');
  const buttons = scope.getByRole('group', { name: 'Pagination' }).getByRole('button');
  const geometry = () => buttons.evaluateAll(elements => elements.map(el => {
    const { x, y, width, height } = el.getBoundingClientRect();
    return { x, y, width, height };
  }));
  const previous = buttons.first();
  const next = buttons.last();
  await expect(previous).toHaveCSS('padding-left', '20px');
  await expect(next).toHaveCSS('padding-right', '20px');
  const initial = await geometry();
  await next.focus();
  await page.keyboard.press('Shift+Tab');
  await expect(previous).toBeFocused();
  expect(await geometry()).toEqual(initial);
  await page.keyboard.press('Tab');
  await expect(next).toBeFocused();
  expect(await geometry()).toEqual(initial);
});

for (const orientation of ['horizontal', 'vertical']) {
  for (const colorMode of ['light', 'dark']) {
    test(`${orientation} joined edges and outline focus in ${colorMode} mode`, { tag: ['@button-group', '@focus'] }, async ({ page }) => {
      const vertical = orientation === 'vertical';
      const themed = await visit(page, 'button-group', { colorMode, orientation, translucentBorder: true });
      const secondary = themed.getByTestId('secondary').getByRole('button');
      await expect(secondary.last()).toHaveCSS('border-top-color', 'rgba(0, 64, 128, 0.5)');
      expect(await secondary.last().evaluate(el => getComputedStyle(el).boxShadow)).toContain('rgba(0, 64, 128, 0.5)');
      await expectJoinedEdge(secondary.last(), vertical, false);
      for (const [index, control] of (await secondary.all()).entries()) {
        const first = index === 0;
        await control.hover();
        await expectJoinedEdge(control, vertical, first);
        await page.mouse.down();
        await expectJoinedEdge(control, vertical, first);
        await page.mouse.up();
      }
      await page.mouse.move(1, 1);
      const scope = await visit(page, 'button-group', { colorMode, orientation });
      const subtle = await scope.getByTestId('joined').evaluate(el => getComputedStyle(el).borderLeftColor);
      const edge = vertical ? 'border-top' : 'border-left';
      const mixed = scope.getByTestId('mixed').getByRole('button');
      // Hidden siblings must not flatten the outer corners in RTL.
      await expect(mixed.first()).not.toHaveCSS('border-top-right-radius', '0px');
      await expect(mixed.last()).not.toHaveCSS('border-bottom-left-radius', '0px');
      const axis = vertical ? 'block' : 'inline';
      for (const index of [0, 2, 4]) {
        await expect(mixed.nth(index)).not.toHaveCSS(`border-${axis}-end-color`, 'rgba(0, 0, 0, 0)');
        await expect(mixed.nth(index + 1)).toHaveCSS(`border-${axis}-start-color`, 'rgba(0, 0, 0, 0)');
      }
      for (const variant of ['neutral', 'ghost', 'solid', 'outline', 'secondary']) {
        const outlined = variant === 'outline' || variant === 'secondary';
        const buttons = scope.getByTestId(variant).getByRole('button');
        const first = buttons.first();
        const last = buttons.last();
        const [a, b] = await buttons.evaluateAll(elements => elements.map(el => el.getBoundingClientRect().toJSON()));
        expect(vertical ? b.top - a.bottom : b.left - a.right).toBe(outlined ? -1 : 0);
        expect(vertical ? [b.left, b.right] : [b.top, b.bottom]).toEqual(vertical ? [a.left, a.right] : [a.top, a.bottom]);
        const color = outlined
          ? await last.evaluate(el => getComputedStyle(el).borderColor)
          : await last.evaluate(el => getComputedStyle(el, '::before').backgroundColor);
        if (!outlined) {
          await expect(last).toHaveCSS(`${edge}-color`, 'rgba(0, 0, 0, 0)');
          const [thickness, length, top, left] = await last.evaluate((el, vertical) => {
            const seam = getComputedStyle(el, '::before');
            return vertical
              ? [seam.height, seam.width, seam.top, seam.left]
              : [seam.width, seam.height, seam.top, seam.left];
          }, vertical);
          expect(thickness).toBe('1px');
          expect(parseFloat(length)).toBeCloseTo(vertical ? b.width : b.height, 2);
          expect([top, left]).toEqual(['-1px', '-1px']);
        }
        expect(color).not.toBe('rgba(0, 0, 0, 0)');
        if (variant === 'solid') {
          expect(color).not.toBe(subtle);
          // Resolve color-mix() and rgba() alike, then check contrast against the actual fill.
          const { alpha, fill, separator } = await last.evaluate((el, border) => {
            const context = new OffscreenCanvas(1, 1).getContext('2d');
            const paint = value => {
              context.fillStyle = value;
              context.fillRect(0, 0, 1, 1);
              return [...context.getImageData(0, 0, 1, 1).data];
            };
            const alpha = paint(border)[3];
            context.clearRect(0, 0, 1, 1);
            const fill = paint(getComputedStyle(el).backgroundColor);
            return { alpha, fill, separator: paint(border) };
          }, color);
          expect(alpha).toBeGreaterThan(0);
          expect(alpha).toBeLessThan(255);
          expect(separator).not.toEqual(fill);
        } else if (outlined) {
          const restingShadow = await last.evaluate(el => getComputedStyle(el).boxShadow);
          expect(restingShadow).toContain(color);
          await expect(first).toHaveCSS('box-shadow', restingShadow);
          await expectJoinedEdge(last, vertical, false);
          for (const control of [first, last]) {
            await control.hover();
            await expectJoinedEdge(control, vertical, control === first);
            await page.mouse.down();
            await expectJoinedEdge(control, vertical, control === first);
            await page.mouse.up();
          }
          await page.mouse.move(1, 1);
          await last.focus();
          await page.keyboard.press('Shift+Tab');
          await expect(first).toBeFocused();
          await expect(first).not.toHaveCSS('box-shadow', 'none');
          await expect(first).not.toHaveCSS('box-shadow', restingShadow);
          expect(await first.evaluate(el => el.getBoundingClientRect().toJSON())).toEqual(a);
          const x = vertical ? a.left + a.width / 2 : a.right - 0.5;
          const y = vertical ? a.bottom - 0.5 : a.top + a.height / 2;
          expect(await first.evaluate((el, point) => el.contains(document.elementFromPoint(...point)), [x, y])).toBe(true);
          await page.keyboard.press('Tab');
          await expect(last).toBeFocused();
          await expect(last).not.toHaveCSS(`${edge}-color`, color);
          await expect(last).not.toHaveCSS('box-shadow', 'none');
          await expect(last).not.toHaveCSS('box-shadow', restingShadow);
          expect(await last.evaluate(el => el.getBoundingClientRect().toJSON())).toEqual(b);
        } else {
          expect(color).toBe(subtle);
        }
      }
    });
  }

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
      const divider = await last.evaluate(el => getComputedStyle(el, '::before').content);
      if (layout === 'joined') {
        expect(gap).toBe(0);
        expect(inner).toBe('0px');
        expect(divider).toBe('""');
      } else {
        expect(divider).toBe('none');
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
