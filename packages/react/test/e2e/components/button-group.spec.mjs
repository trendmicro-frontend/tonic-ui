import { expect, test } from '@playwright/test';
import { visit } from '../helpers.mjs';
import { capture, captureColorModes } from '../../../../../test/e2e/screenshots.mjs';

// Check both sides of the seam. A missing corner can be on the masked button.
const expectEqualWidthSeam = async (first, second) => {
  const { x, y, height } = await second.boundingBox();
  const stroke = 1;
  const png = await first.page().screenshot({
    clip: { x: Math.round(x) - 2 * stroke, y: Math.round(y), width: 4 * stroke, height: Math.round(height) },
    animations: 'disabled',
    scale: 'css',
  });
  const rows = await first.evaluate(async (_, { image, stroke }) => {
    const bitmap = await createImageBitmap(await (await fetch(`data:image/png;base64,${image}`)).blob());
    const { width, height } = bitmap;
    const ctx = new OffscreenCanvas(width, height).getContext('2d');
    ctx.drawImage(bitmap, 0, 0);
    bitmap.close();
    const pixels = new Uint32Array(ctx.getImageData(0, 0, width, height).data.buffer);
    const isBorder = pixel => pixel === pixels[0] || pixel === pixels[width - 1];
    const middle = Math.floor(height / 2) * width;
    return {
      top: pixels.subarray(0, width * stroke).every(isBorder),
      bottom: pixels.subarray(-width * stroke).every(isBorder),
      middle: Array.from(pixels.subarray(middle, middle + width), isBorder),
    };
  }, { image: png.toString('base64'), stroke });
  expect(rows.top && rows.bottom).toBe(true);
  const blank = '0'.repeat(stroke);
  const line = '1'.repeat(stroke);
  expect([blank + line + blank + blank, blank + blank + line + blank]).toContain(rows.middle.map(Number).join(''));
};

for (const variant of ['solid', 'neutral', 'outline', 'ghost', 'emphasis']) {
  test(`button matrix ${variant}`, { tag: '@button-group' }, async ({ page }) => {
    await page.setViewportSize({ width: 960, height: 720 });
    const matrix = page.getByTestId('matrix');
    const actions = matrix.getByRole('button', { disabled: false });
    const equal = matrix.getByRole('group', { name: 'Equal width' }).getByRole('button');
    await captureColorModes(page, 'button-group', `${variant}-single-focus`, async (colorMode) => {
      await visit(page, 'button-group', { variant, colorMode });
      const controls = await actions.all();
      const geometry = () => actions.evaluateAll(nodes => nodes.map(node => node.getBoundingClientRect().toJSON()));
      const initial = await geometry();
      if (variant === 'outline') {
        await expectEqualWidthSeam(equal.first(), equal.last());
      }
      for (const action of controls) {
        await page.keyboard.press('Tab');
        await expect(action).toBeFocused();
        await expect(action).toHaveCSS('box-shadow', /0px 0px 0px 1px, .*0px 0px 0px 2px$/);
        expect(await geometry()).toEqual(initial);
      }
      await page.keyboard.press('Tab');
      await expect(page.getByTestId('page-outside')).toBeFocused();
      if (variant === 'outline') {
        expect(await equal.last().evaluate(node => node.getAnimations().map(a => a.transitionProperty))).not.toContain('border-left-color');
        await expectEqualWidthSeam(equal.first(), equal.last());
      }
      for (const action of controls.reverse()) {
        await page.keyboard.press('Shift+Tab');
        await expect(action).toBeFocused();
      }
    });

    if (process.env.E2E_SCREENSHOTS !== '1') {
      return;
    }
    for (const target of ['single', 'joined', 'compact', 'separate', 'Equal width']) {
      const single = target === 'single';
      const layout = target === 'Equal width' ? 'equal-width' : target;
      for (const state of single ? ['hover', 'pressed'] : ['focus', 'hover', 'pressed']) {
        await captureColorModes(page, 'button-group', `${variant}-${layout}-${state}`, async (colorMode) => {
          await page.mouse.up();
          await page.mouse.move(1, 1);
          await visit(page, 'button-group', { variant, colorMode });
          const group = matrix.getByRole('group', { name: target }).getByRole('button');
          const control = single ? actions.first() : group.nth(1);
          if (state === 'focus') {
            await group.first().focus();
            await page.keyboard.press('Tab');
            await expect(control).toBeFocused();
          } else {
            await control.hover();
            if (state === 'pressed') {
              await page.mouse.down();
            }
          }
          await control.evaluate(node => Promise.all(node.getAnimations().filter(animation => animation instanceof CSSTransition).map(animation => animation.finished)));
        });
      }
    }
  });
}

if (process.env.E2E_SCREENSHOTS === '1') {
  for (const orientation of ['horizontal', 'vertical']) {
    test(`review ${orientation} joined and RTL groups`, { tag: '@button-group' }, async ({ page }) => {
      await page.setViewportSize({ width: 1520, height: 800 });
      await captureColorModes(page, 'button-group', orientation, async (colorMode) => {
        await visit(page, 'button-group', { colorMode, orientation });
        await expect(page.getByTestId('mixed')).toBeVisible();
      });
    });
  }
}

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
        await expect(last).not.toHaveCSS('transition-property', /box-shadow|all/);
        expect(vertical ? b.top - a.bottom : b.left - a.right).toBe(outlined ? -1 : 0);
        expect(vertical ? [b.left, b.right] : [b.top, b.bottom]).toEqual(vertical ? [a.left, a.right] : [a.top, a.bottom]);
        const color = await last.evaluate((el, edge) => getComputedStyle(el).getPropertyValue(`${edge}-color`), edge);
        expect(color).not.toBe('rgba(0, 0, 0, 0)');
        if (!outlined) {
          await expect(first).toHaveCSS('border-width', '0px');
          await expect(last).toHaveCSS('border-width', vertical ? '1px 0px 0px' : '0px 0px 0px 1px');
          for (const control of [first, last]) {
            await expect(control).toHaveCSS('padding-left', '12px');
            await expect(control).toHaveCSS('padding-right', '12px');
            await control.hover();
            await expect(last).toHaveCSS(`${edge}-color`, color);
            if (variant === 'ghost') {
              expect(color).toBe(subtle);
            } else {
              await expect(control).toHaveCSS('background-color', color);
            }
          }
          await page.mouse.move(1, 1);
          await first.focus();
          await page.keyboard.press('Tab');
          await expect(last).toBeFocused();
          await expect(last).toHaveCSS('transition-property', 'background-color, color');
          await expect(last).toHaveCSS(`${edge}-color`, 'rgba(0, 0, 0, 0)');
          await expect(last).toHaveCSS('box-shadow', /0px 0px 0px 1px, .*0px 0px 0px 2px$/);
          expect(await last.evaluate(el => el.getBoundingClientRect().toJSON())).toEqual(b);
        } else {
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
          await expect(first).toHaveCSS('box-shadow', /0px 0px 0px 1px, .*0px 0px 0px 2px$/);
          expect(await first.evaluate(el => el.getBoundingClientRect().toJSON())).toEqual(a);
          const x = vertical ? a.left + a.width / 2 : a.right - 0.5;
          const y = vertical ? a.bottom - 0.5 : a.top + a.height / 2;
          expect(await first.evaluate((el, point) => el.contains(document.elementFromPoint(...point)), [x, y])).toBe(true);
          await page.keyboard.press('Tab');
          await expect(last).toBeFocused();
          await expect(last).toHaveCSS(`${edge}-color`, color);
          await expect(last).toHaveCSS('box-shadow', /0px 0px 0px 1px, .*0px 0px 0px 2px$/);
          expect(await last.evaluate(el => el.getBoundingClientRect().toJSON())).toEqual(b);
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
      const divider = vertical ? 'border-top-width' : 'border-left-width';
      if (layout === 'joined') {
        expect(gap).toBe(0);
        expect(inner).toBe('0px');
        await expect(last).toHaveCSS(divider, '1px');
      } else {
        await expect(last).toHaveCSS(divider, '0px');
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
