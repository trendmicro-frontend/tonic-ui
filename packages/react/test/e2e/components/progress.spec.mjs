import { expect, test } from '@playwright/test';
import { visit } from '../helpers.mjs';

test('small progress rings keep a valid midpoint when the stroke is thick', { tag: '@progress' }, async ({ page }) => {
  const scope = await visit(page, 'progress');
  const ring = scope.getByRole('progressbar', { name: 'Loading' });
  await expect(ring.locator('svg')).toHaveCSS('overflow', 'visible');
  const indicator = ring.locator('circle').last();
  const offsets = await indicator.evaluate(async (circle) => {
    const [animation] = circle.getAnimations();
    animation.pause();
    await animation.ready;
    const { duration } = animation.effect.getTiming();
    return [0.5, 0.75].map((fraction) => {
      animation.currentTime = duration * fraction;
      return parseFloat(getComputedStyle(circle).strokeDashoffset);
    });
  });
  expect(offsets[0]).toBe(0);
  expect(offsets[1]).toBeLessThan(0);
});
