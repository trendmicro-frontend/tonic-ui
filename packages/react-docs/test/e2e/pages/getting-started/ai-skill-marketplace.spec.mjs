import { expect, test } from '@playwright/test';

test('shows marketplace installation before optional MCP setup and loads the public SVG logo', { tag: '@docs' }, async ({ page, baseURL }) => {
  await page.goto('./');

  const main = page.getByRole('main');
  await expect(main.getByRole('heading', { level: 1, name: 'AI skill marketplace' })).toBeVisible();
  await expect(main.getByText('Installing a plugin does not configure or start', { exact: false })).toBeVisible();

  const configPath = '/path/to/tonic-ui/tonic-ui-mcp.config.js';
  const command = `npx -y @tonic-ui/mcp --config ${configPath}`;
  const blocks = main.locator('pre');
  const ompConfig = blocks.filter({ hasText: '"stdio"' });
  const optional = main.getByText('Optional: configure MCP.', { exact: true });
  const links = page.locator('#toc').getByRole('link');

  const clients = [
    {
      name: 'Codex',
      anchor: '#codex',
      install: 'codex plugin add tonic-ui-dev@tonic-ui',
      setup: blocks.filter({ hasText: `codex mcp add tonic-ui -- ${command}` }),
      verify: 'codex mcp list',
    },
    {
      name: 'Claude Code',
      anchor: '#claude-code',
      install: 'claude plugin install tonic-ui-dev@tonic-ui',
      setup: blocks.filter({ hasText: `claude mcp add --transport stdio tonic-ui -- ${command}` }),
      verify: 'claude mcp list',
    },
    {
      name: 'OMP',
      anchor: '#omp',
      install: 'omp plugin install tonic-ui-dev@tonic-ui',
      setup: ompConfig,
      verify: '/mcp list',
    },
  ];

  await expect(links).toHaveText(clients.map(({ name }) => name));

  for (const [index, { name, anchor, install, setup, verify }] of clients.entries()) {
    const heading = main.getByRole('heading', { name, exact: true });
    const link = links.nth(index);
    const client = install.split(' ')[0];
    const marketplace = `${client} plugin marketplace add https://github.com/trendmicro-frontend/tonic-ui.git`;
    const installBlock = blocks.filter({ hasText: `${marketplace} ${install}` });
    const confirm = main.getByText(verify, { exact: true });
    const steps = [heading, installBlock, optional.nth(index), setup, confirm];
    const orderedSteps = steps.reduce((previous, step) => previous.or(step));
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', anchor);
    await expect(heading).toHaveAttribute('id', anchor.slice(1));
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

  const logo = page.locator('img[src*="/images/tonic-logo-"]:visible').first();
  await expect(logo).toBeVisible();
  const colorScheme = await page.locator('html').getAttribute('data-color-scheme');
  const logoURL = new URL(`../../images/tonic-logo-${colorScheme}.svg`, baseURL);
  await expect.poll(() => logo.evaluate(image => image.currentSrc)).toBe(logoURL.href);
  await expect.poll(() => logo.evaluate(image => image.naturalWidth)).toBeGreaterThan(0);
});

test('opens the marketplace from the old MCP bookmark without JavaScript', { tag: '@docs' }, async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  try {
    await page.goto(new URL('../mcp/', baseURL).href);
    await expect(page).toHaveURL(baseURL);
  } finally {
    await page.close();
  }
});
