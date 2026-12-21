import { expect, test } from '@playwright/test';
import { captureColorModes } from '../../../../../test/e2e/screenshots.mjs';

test('browses component guides and API references by category', async ({ page }) => {
  await page.goto('./');
  const sidebar = page.locator('#sidenav:visible');
  const main = page.getByRole('main');
  const filters = main.getByRole('group', { name: 'Category' });
  const actions = filters.getByRole('button', { name: 'Actions' });
  const button = main.getByRole('link', { name: 'Button Actions', exact: true });
  const input = main.getByRole('link', { name: 'Input Inputs', exact: true });
  await expect(sidebar.locator('[data-title]')).toHaveText([
    'Getting started',
    'Foundations',
    'Components',
    'Patterns',
    'Component API',
    'Icons',
    'Styled System',
    'Theme',
    'Contributing',
    'Experiments',
    'Playground',
  ]);
  await expect(input).toBeVisible();
  const guideCount = await sidebar.locator('[data-path^="components/"]').count();
  await expect(main.getByText(`${guideCount} pages`, { exact: true })).toBeVisible();
  await actions.click();
  await actions.press('Enter');
  await expect(actions).toHaveAttribute('aria-pressed', 'true');
  const actionCount = await main.getByRole('link', { name: / Actions$/ }).count();
  await expect(main.getByText(`${actionCount} pages`, { exact: true })).toBeVisible();
  await expect(input).toHaveCount(0);
  await expect(button).toBeVisible();
  await captureColorModes(page, 'components', 'actions', async (mode) => {
    const root = page.locator('html');
    if (await root.getAttribute('data-color-scheme') !== mode) {
      await page.getByTitle('Toggle color mode').click();
    }
    await expect(root).toHaveAttribute('data-color-scheme', mode);
    await button.scrollIntoViewIfNeeded();
    await filters.evaluate(async (group) => {
      await Promise.all(group.getAnimations({ subtree: true }).map(animation => animation.finished));
    });
  });
  await filters.getByRole('button', { name: 'All', exact: true }).click();
  await expect(input).toBeVisible();
  await sidebar.locator('[data-title="Component API"]').click();
  await sidebar.locator('[data-path="component-api/overview"]').click();
  await expect(main.getByRole('heading', { name: 'Component API', exact: true })).toBeVisible();
  await button.click();
  await expect(page).toHaveURL(/\/component-api\/components\/button\/?$/);
  await expect(main.locator('#props')).toBeVisible();
  await main.locator('a[href$="/components/button/"]').click();
  await expect(page).toHaveURL(/\/components\/button\/?$/);
  await expect(main.locator('#props')).toHaveCount(0);
  await expect(main.getByRole('link', { name: '<Button />', exact: true })).toHaveAttribute('href', /component-api\/components\/button\/?$/);
  await main.getByRole('link', { name: 'API', exact: true }).first().click();
  await expect(main.getByRole('heading', { name: 'Button API', exact: true })).toBeVisible();
});
