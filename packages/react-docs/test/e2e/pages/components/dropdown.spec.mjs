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
  const sourceButton = sourceItem.getByRole('button', { name: 'SearchDropdown.js', exact: true });
  const chevron = sourceButton.locator('svg[aria-hidden="true"]');
  const source = main.locator('pre').filter({ hasText: 'const SearchDropdown = forwardRef(' });
  const right = 'matrix(1, 0, 0, 1, 0, 0)';
  const down = 'matrix(0, 1, -1, 0, 0, 0)';
  const transitions = await chevron.evaluateHandle(icon => {
    const properties = [];
    icon.addEventListener('transitionrun', event => properties.push(event.propertyName));
    return properties;
  });

  await expect(sourceButton).toHaveAttribute('aria-expanded', 'false');
  await expect(source).toHaveCount(0);
  await expect(chevron).toHaveCSS('transform', right);
  await expect(chevron).toHaveCSS('transition-property', 'transform');
  await expect(chevron).toHaveCSS('transition-duration', '0.15s');

  await sourceButton.press('Enter');
  await expect(sourceButton).toHaveAttribute('aria-expanded', 'true');
  await expect(source).toContainText('export default SearchDropdown;');
  await expect(chevron).toHaveCSS('transform', down);
  await expect.poll(() => transitions.jsonValue()).toEqual(['transform']);

  const prepareSourceScreenshot = async (mode) => {
    const root = page.locator('html');
    if (await root.getAttribute('data-color-scheme') !== mode) {
      await page.getByTitle('Toggle color mode').click();
    }
    await expect(root).toHaveAttribute('data-color-scheme', mode);
    await expect.poll(() => sourceItem.evaluate(item => item.getAnimations({ subtree: true }).length)).toBe(0);
    await sourceButton.evaluate(button => button.scrollIntoView({ block: 'center', behavior: 'instant' }));
  };

  await captureColorModes(page, 'dropdown', 'source', async (mode) => {
    await prepareSourceScreenshot(mode);
    await expect(source).toBeInViewport();
  });

  await sourceButton.press('Space');
  await expect(sourceButton).toHaveAttribute('aria-expanded', 'false');
  await expect(chevron).toHaveCSS('transform', right);
  await expect.poll(() => transitions.jsonValue()).toEqual(['transform', 'transform']);
  await expect(source).toHaveCount(0);

  await captureColorModes(page, 'dropdown', 'source-collapsed', async (mode) => {
    await prepareSourceScreenshot(mode);
    await expect(sourceButton).toBeInViewport();
  });

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(chevron).toHaveCSS('transition-property', 'none');

  await sourceButton.press('Enter');
  await expect(sourceButton).toHaveAttribute('aria-expanded', 'true');
  await expect(chevron).toHaveCSS('transform', down);
  await expect(source).toBeVisible();

  await sourceButton.press('Space');
  await expect(sourceButton).toHaveAttribute('aria-expanded', 'false');
  await expect(chevron).toHaveCSS('transform', right);
  await expect(source).toHaveCount(0);
  expect(await transitions.jsonValue()).toEqual(['transform', 'transform']);
  await transitions.dispose();

  await main.getByRole('link', { name: 'API', exact: true }).first().click();
  await expect(page).toHaveURL(/#api$/);
  await main.getByRole('link', { name: '<Dropdown />', exact: true }).click();
  await expect(page).toHaveURL(/\/component-api\/components\/dropdown\/?$/);
  await expect(main.getByRole('heading', { name: 'Dropdown API', exact: true })).toBeVisible();
});
