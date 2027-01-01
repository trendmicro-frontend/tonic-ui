import { expect, test } from '@playwright/test';
import { captureColorModes } from '../../../../../../test/e2e/screenshots.mjs';

test('shows marketplace installation before optional MCP setup and renders the header logo', { tag: '@docs' }, async ({ page, baseURL }) => {
  await page.goto('./');

  const main = page.getByRole('main');
  await expect(main.getByRole('heading', { level: 1, name: 'AI skill marketplace' })).toBeVisible();
  await expect(main.getByText('Installing a plugin does not configure', { exact: false })).toBeVisible();
  const marketplaceTable = main.getByRole('table');
  await expect(marketplaceTable.getByRole('columnheader')).toHaveText(['Plugin', 'Description']);
  const pluginLinks = marketplaceTable.locator('tbody').getByRole('link');
  await expect(pluginLinks.first()).toBeVisible();
  const pluginNames = await pluginLinks.allTextContents();
  await expect(main.getByRole('heading', { level: 2 })).toHaveText(['Installation', 'MCP setup']);

  const configPath = '/path/to/tonic-ui/tonic-ui-mcp.config.js';
  const command = `npx -y @tonic-ui/mcp --config ${configPath}`;
  const blocks = main.locator('pre');
  const ompConfig = blocks.filter({ hasText: '"stdio"' });
  const mcp = main.getByRole('heading', { level: 2, name: 'MCP setup', exact: true });
  const links = page.locator('#toc').getByRole('link');

  const clients = [
    {
      name: 'Codex',
      anchor: '#codex',
      client: 'codex',
      action: 'add',
      setup: blocks.filter({ hasText: `codex mcp add tonic-ui -- ${command}` }),
      verify: 'codex mcp list',
    },
    {
      name: 'Claude Code',
      anchor: '#claude-code',
      client: 'claude',
      action: 'install',
      setup: blocks.filter({ hasText: `claude mcp add --scope user --transport stdio tonic-ui -- ${command}` }),
      verify: 'claude mcp list',
    },
    {
      name: 'OMP',
      anchor: '#omp',
      client: 'omp',
      action: 'install',
      setup: ompConfig,
      verify: '/mcp list',
    },
  ];

  await expect(links).toHaveText(['Installation', ...clients.map(({ name }) => name), 'MCP setup', 'Claude', 'Codex', 'OMP']);
  await expect(links.and(page.getByRole('link', { name: 'MCP setup', exact: true }))).toHaveAttribute('href', '#mcp-setup');

  for (const { name, anchor, client, action, setup, verify } of clients) {
    const heading = main.getByRole('heading', { level: 3, name, exact: true }).first();
    const link = links.and(page.getByRole('link', { name, exact: true })).first();
    const marketplace = `${client} plugin marketplace add https://github.com/trendmicro-frontend/tonic-ui.git`;
    const installBlock = blocks.filter({ hasText: marketplace });
    const confirm = main.getByText(verify, { exact: true });
    const steps = [heading, installBlock, mcp, setup, confirm];
    const orderedSteps = steps.reduce((previous, step) => previous.or(step));
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', anchor);
    await expect(heading).toHaveAttribute('id', anchor.slice(1));
    await expect(installBlock).toHaveCount(1);
    expect((await installBlock.innerText()).trim().split('\n')).toEqual([
      marketplace,
      ...pluginNames.map(plugin => `${client} plugin ${action} ${plugin}@tonic-ui`),
    ]);
    for (const [stepIndex, step] of steps.entries()) {
      await expect(orderedSteps.nth(stepIndex).and(step)).toBeVisible();
    }
  }

  await expect(main.getByText('~/.omp/agent/mcp.json', { exact: true })).toBeVisible();
  await expect(main.getByText('.omp/mcp.json', { exact: true })).toBeVisible();
  expect(JSON.parse(await ompConfig.innerText())).toEqual({
    mcpServers: {
      'tonic-ui': {
        type: 'stdio',
        command: 'npx',
        args: ['-y', '@tonic-ui/mcp', '--config', configPath],
      },
    },
  });

  const logo = '[data-icon="TrendAIIcon"]';
  const header = page.locator('header');
  const headerLink = header.getByRole('link', { name: /^Tonic UI/ });
  await expect(headerLink).toHaveAttribute('href', new URL('../../', baseURL).pathname);
  await captureColorModes(page, 'docs-brand', 'header', async (mode) => {
    const root = page.locator('html');
    if (await root.getAttribute('data-color-scheme') !== mode) {
      await page.getByTitle('Toggle color mode').click();
    }
    await expect(root).toHaveAttribute('data-color-scheme', mode);
    await expect(headerLink.locator(logo)).toBeVisible();
    await expect(headerLink.locator(logo)).toHaveAttribute('aria-hidden', 'true');
  });

  await main.getByRole('link', { name: 'AI contributing skills', exact: true }).click();
  await expect(page).toHaveURL(new URL('../../contributing/ai-contributing-skills/', baseURL).href);
  await expect(main.getByRole('heading', { level: 1, name: 'AI contributing skills', exact: true })).toBeVisible();
  const catalog = main.getByRole('table').filter({ has: page.getByRole('columnheader', { name: 'Skill', exact: true }) });
  await expect(catalog.getByRole('columnheader')).toHaveText(['Skill', 'Description']);
  const row = catalog.locator('tbody tr').first();
  const skill = row.getByRole('link');
  await expect(row.getByRole('cell').nth(1)).toHaveText(/\S/);
  const name = await skill.innerText();
  await expect(skill).toHaveAttribute('href', new RegExp(`/internal/skills/${name}/SKILL\\.md$`));
  const sidebar = page.locator('#sidenav');
  const skillsLink = sidebar.getByRole('link', { name: 'AI contributing skills', exact: true });
  const guidelinesLink = sidebar.getByRole('link', { name: 'Contributing guidelines', exact: true });
  await expect(skillsLink.or(guidelinesLink)).toHaveText(['AI contributing skills', 'Contributing guidelines']);
  await expect(main.getByRole('link', { name: 'contributor skills catalog' })).toHaveAttribute(
    'href', 'https://github.com/trendmicro-frontend/tonic-ui/blob/main/internal/skills/README.md',
  );

  await page.setViewportSize({ width: 390, height: 844 });
  await header.getByRole('button').filter({ has: page.locator('[data-icon="MenuIcon"]') }).click();
  const mobileHome = sidebar.getByRole('link', { name: 'Tonic UI', exact: true });
  await expect(mobileHome.locator(logo)).toBeVisible();
  await mobileHome.click();
  await expect(page).toHaveURL(new URL('../../', baseURL).href);
  await expect(header.locator(logo)).toBeVisible();
});
