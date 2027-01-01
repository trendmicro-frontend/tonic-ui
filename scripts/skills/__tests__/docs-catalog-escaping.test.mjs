import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { renderContributorSkillsPage } from '../docs-catalogs.mjs';

test('escapes MDX characters without breaking escaped table pipes', t => {
  const root = mkdtempSync(join(tmpdir(), 'docs-catalog-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const files = {
    'internal/skills/example/SKILL.md': '# Example\n',
    'internal/skills/README.md': [
      '| Skill | Description |',
      '| --- | --- |',
      String.raw`| [example](example/SKILL.md) | Show \<file> and \{name} with A\|B. |`,
      '',
    ].join('\n'),
    'packages/react-docs/pages/contributing/ai-contributing-skills/index.page.mdx.template': '{{CONTRIBUTOR_SKILLS_TABLE}}\n',
  };
  for (const [path, content] of Object.entries(files)) {
    const file = join(root, path);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, content);
  }
  assert.ok(renderContributorSkillsPage(root).includes(String.raw` | Show \\\<file> and \\\{name\} with A\|B. |`));
});
