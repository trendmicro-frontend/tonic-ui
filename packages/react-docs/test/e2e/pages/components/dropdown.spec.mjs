import { expect, test } from '@playwright/test';
import { captureColorModes } from '../../../../../../test/e2e/screenshots.mjs';

test('renders a live MDX example, raw source, and linked API page', { tag: ['@docs', '@dropdown'] }, async ({ page }) => {
  await page.goto('./');
  const main = page.locator('main .main-content');
  const heading = main.locator('h2#playground');
  await expect(heading).toHaveText('Playground');
  await expect(heading.locator('a.anchor-link')).toHaveAttribute('href', '#playground');
  await expect(heading.locator('svg use')).toHaveAttribute('xlink:href', '#anchor-link-icon');

  await main.getByRole('button', { name: 'DropdownChip', exact: true }).click();
  await expect(main.getByText('isClosable', { exact: true }).first()).toBeVisible();
  const sourceItem = main.getByRole('listitem').filter({ hasText: 'SearchDropdown.js' });
  await sourceItem.getByText('SearchDropdown.js', { exact: true }).click();
  const source = main.locator('pre').filter({ hasText: 'const SearchDropdown = forwardRef(' });
  await expect(source).toContainText('export default SearchDropdown;');
  await captureColorModes(page, 'dropdown', 'source', async (mode) => {
    const root = page.locator('html');
    if (await root.getAttribute('data-color-scheme') !== mode) {
      await page.getByTitle('Toggle color mode').click();
    }
    await expect(root).toHaveAttribute('data-color-scheme', mode);
    await expect.poll(() => sourceItem.evaluate(item => item.getAnimations({ subtree: true }).length)).toBe(0);
    await sourceItem.evaluate(item => item.scrollIntoView({ block: 'start', behavior: 'instant' }));
    await expect(source).toBeInViewport();
  });

  await main.getByRole('link', { name: 'API', exact: true }).first().click();
  await expect(page).toHaveURL(/#api$/);
  await main.getByRole('link', { name: '<Dropdown />', exact: true }).click();
  await expect(page).toHaveURL(/\/component-api\/components\/dropdown\/?$/);
  await expect(main.getByRole('heading', { name: 'Dropdown API', exact: true })).toBeVisible();
});
