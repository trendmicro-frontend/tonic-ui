import { expect, test } from '@playwright/test';
import { events, visit } from '../helpers.mjs';

test.describe('System color mode', { tag: ['@color-mode', '@media'] }, () => {
  test('uses the dark root scheme with a more specific variable selector', async ({ page }) => {
    await visit(page, 'color-mode', { scopes: '1', colorMode: 'dark' });
    await expect(page.locator(':root')).toHaveAttribute('data-color-scheme', 'dark');
    const sample = page.getByTestId('root-sample');
    await expect(sample).toHaveCSS('color', 'rgb(238, 238, 238)');
    await expect(sample).toHaveCSS('background-color', 'rgb(238, 238, 238)');
    await expect(page.getByTestId('light')).toHaveCSS('color', 'rgb(17, 17, 17)');
  });

  for (const useCSSVariables of [true, false]) {
    test(`resolves nested main aliases and fixed mode references with useCSSVariables=${useCSSVariables}`, async ({ page }) => {
      const scope = await visit(page, 'color-mode', {
        scopes: '1',
        ...(!useCSSVariables && { noVariables: '1' }),
      });
      const light = 'rgb(17, 17, 17)';
      const dark = 'rgb(238, 238, 238)';
      for (const [id, color] of [['light', light], ['dark', dark], ['nested-light', light]]) {
        const sample = scope.getByTestId(id);
        await expect(sample).toHaveCSS('color', color);
        await expect(sample).toHaveCSS('background-color', color);
        await expect(sample).toHaveCSS('border-top-color', dark);
        await expect(sample).toHaveCSS('border-bottom-color', light);
        await expect(sample).toHaveCSS('outline-color', 'rgb(17, 34, 51)');
        const down = await scope.getByTestId(`${id}-down`).evaluate(el => getComputedStyle(el).boxShadow);
        expect(down).not.toBe('none');
        await expect(sample).toHaveCSS('box-shadow', down);
        const embedded = scope.getByTestId(`${id}-embedded`);
        await expect(embedded).toHaveCSS('box-shadow', `${color} 0px 1px 4px 0px`);
        await expect(embedded).toHaveCSS('color', color);
        await expect(embedded).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
        const aliases = scope.getByTestId(`${id}-aliases`);
        await expect(aliases).toHaveCSS('color', color);
        await expect(aliases).toHaveCSS('background-color', id === 'dark' ? 'rgb(255, 0, 0)' : 'rgba(0, 0, 0, 0)');
      }
      const sample = scope.getByTestId('nested-light');
      await expect(sample).toHaveCSS('font-size', '16px');
      await expect(sample).toHaveCSS('padding', '4px');
      await expect(sample).toHaveCSS('border-top-left-radius', '4px');
      await expect(sample).toHaveCSS('border-bottom-right-radius', '6px');
      await expect(sample).toHaveCSS('z-index', '1500');
      for (const [width, expected] of [[640, '64px'], [960, '128px']]) {
        await page.setViewportSize({ width, height: 720 });
        await expect(sample).toHaveCSS('width', expected);
      }
      const vars = await sample.evaluate(el => {
        const css = getComputedStyle(el);
        return ['fontSize', 'fontSizes'].map(name => css.getPropertyValue(`--sample-${name}-md`).trim());
      });
      expect(vars).toEqual([useCSSVariables ? '1rem' : '', '']);
      const lightShadow = await scope.getByTestId('light').evaluate(el => getComputedStyle(el).boxShadow);
      await expect(scope.getByTestId('dark')).not.toHaveCSS('box-shadow', lightShadow);
    });
  }
  for (const environment of ['document', 'iframe']) {
    test(`tracks the native system preference in ${environment}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: 'dark' });
      const scope = await visit(page, 'color-mode', { environment });
      await expect(scope.getByTestId('color-mode')).toHaveText('dark');
      expect(await events(scope, 'color-mode')).toEqual([{ type: 'color-mode', mode: 'dark' }]);
      await page.emulateMedia({ colorScheme: 'light' });
      await expect(scope.getByTestId('color-mode')).toHaveText('light');
      await page.emulateMedia({ colorScheme: 'dark' });
      await expect(scope.getByTestId('color-mode')).toHaveText('dark');
    });
  }

  test('queries the iframe window rather than the parent window', async ({ page }) => {
    const scope = await visit(page, 'color-mode', { environment: 'iframe' });
    await scope.getByTestId('unmount').click();
    await page.evaluate(() => {
      for (const win of [window, document.querySelector('iframe').contentWindow]) {
        const nativeMatchMedia = win.matchMedia.bind(win);
        win.__mediaQueries = [];
        win.matchMedia = query => {
          win.__mediaQueries.push(query);
          return nativeMatchMedia(query);
        };
      }
    });
    await scope.getByTestId('remount').click();
    await expect(scope.getByTestId('color-mode')).toBeVisible();
    const queries = await page.evaluate(() => ({
      parent: window.__mediaQueries,
      frame: document.querySelector('iframe').contentWindow.__mediaQueries,
    }));
    expect(queries.parent).toEqual([]);
    expect(queries.frame).toContain('(prefers-color-scheme: dark)');
  });

  test('does not override a controlled mode with the system preference', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    const scope = await visit(page, 'color-mode', { controlled: '' });
    await expect(scope.getByTestId('color-mode')).toHaveText('light');
    await page.emulateMedia({ colorScheme: 'light' });
    await expect(scope.getByTestId('color-mode')).toHaveText('light');
  });
});
