import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import test, { describe } from 'node:test';
import { reviewPluginVersions, validatePluginVersions } from '../lib/validate-plugin-versions.mjs';

const manifest = { name: 'demo', version: '1.0.0', description: 'Demo.', author: { name: 'Team' } };
const put = (root, path, data) => {
  mkdirSync(dirname(join(root, path)), { recursive: true });
  writeFileSync(join(root, path), typeof data === 'string' ? data : `${JSON.stringify(data, null, 2)}\n`);
};
const fixture = (fn) => {
  const root = mkdtempSync(join(tmpdir(), 'tonic-plugin-versions-'));
  try {
    return fn(root);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
};

describe('scripts/plugins / Version policy', () => {
  const git = (root, ...args) => {
    const result = spawnSync('git', args, { cwd: root, encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr);
    return result.stdout.trim();
  };
  const initialize = (root, version = '1.0.0') => {
    git(root, 'init', '-b', 'main');
    git(root, 'config', 'user.email', 'fixture@example.invalid');
    git(root, 'config', 'user.name', 'Fixture');
    put(root, 'plugins/demo/.claude-plugin/plugin.json', { ...manifest, version });
    for (const path of ['SKILL.md', 'reference.md', 'assets/tokens.json', 'scripts/tool.mjs']) {
      put(root, `plugins/demo/${path}`, 'baseline');
    }
    git(root, 'add', '.');
    git(root, 'commit', '-m', 'fixture baseline');
    return git(root, 'rev-parse', 'HEAD');
  };

  test('linked worktree push rejects a missing bump despite an uncommitted fix', () => fixture((root) => {
    const base = initialize(root);
    for (const path of ['.husky/pre-push', 'scripts/plugins/check-push.mjs', 'scripts/plugins/lib']) {
      cpSync(join(import.meta.dirname, '../../..', path), join(root, path), { recursive: true });
    }
    put(root, 'plugins/demo/skills/demo/SKILL.md', 'changed');
    git(root, 'add', '.');
    git(root, 'commit', '-m', 'change skill');
    const linked = join(root, 'linked');
    git(root, 'worktree', 'add', '--detach', linked, 'HEAD');
    git(root, 'config', 'core.hooksPath', '.husky');
    git(root, 'update-ref', 'refs/remotes/origin/main', base);
    const remote = join(root, 'remote.git');
    git(root, 'init', '--bare', remote);
    put(linked, 'plugins/demo/.claude-plugin/plugin.json', { ...manifest, version: '1.0.1' });
    const before = git(linked, 'diff');
    const result = spawnSync('git', ['push', remote, 'HEAD:refs/heads/topic'], {
      cwd: linked, encoding: 'utf8', env: { ...process.env, PLUGIN_BASE_REF: '' },
    });
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /demo.*1\.0\.1.*1\.1\.0.*2\.0\.0/);
    assert.match(result.stderr, /coding agent/);
    assert.equal(git(linked, 'diff'), before);
    assert.equal(git(remote, 'branch', '--list'), '');
  }));

  test('checks each outgoing tip independently of HEAD and skips tags and deletions', () => fixture((root) => {
    const base = initialize(root);
    put(root, 'plugins/demo/skills/demo/SKILL.md', 'changed');
    git(root, 'add', '.');
    git(root, 'commit', '-m', 'change skill');
    const bad = git(root, 'rev-parse', 'HEAD');
    put(root, 'plugins/demo/.claude-plugin/plugin.json', { ...manifest, version: '1.0.1' });
    git(root, 'commit', '-am', 'bump');
    const good = git(root, 'rev-parse', 'HEAD');
    const run = (input, ref = base) => spawnSync(process.execPath, [join(import.meta.dirname, '../check-push.mjs')], {
      input, cwd: root, encoding: 'utf8', env: { ...process.env, PLUGIN_BASE_REF: ref },
    });
    const push = (oid, target) => `HEAD ${oid} refs/heads/${target} ${base}\n`;
    const result = run(push(good, 'good') + push(bad, 'bad'));
    assert.equal(result.status, 1);
    assert.match(result.stderr, /refs\/heads\/bad/);
    assert.equal(run(push(good, 'good') + push(base, 'unchanged')).status, 0);
    assert.equal(run(push(good, 'good'), 'missing-base').status, 1);
    assert.equal(run(`refs/tags/v1 ${bad} refs/tags/v1 ${base}\n(deletion) ${'0'.repeat(40)} refs/heads/old ${bad}\n`, 'missing-base').status, 0);
  }));

  for (const path of ['SKILL.md', 'reference.md', 'assets/tokens.json', 'scripts/tool.mjs']) {
    test(`delivery changes require a bump: ${path}`, () => fixture((root) => {
      const base = initialize(root);
      put(root, `plugins/demo/${path}`, 'changed');
      assert.throws(() => validatePluginVersions(root, base), /demo.*base 1.0.0.*current 1.0.0/);
      git(root, 'add', '.');
      assert.throws(() => validatePluginVersions(root, base), /Increase manifest.version/);
      assert.throws(() => validatePluginVersions(root, base), /node scripts\/plugins\/sync-plugin-marketplace-metadata\.mjs --write/);
      put(root, `plugins/demo/${path}`, 'baseline');
      assert.deepEqual(validatePluginVersions(root, base).changedPlugins, []);
    }));
  }

  test('token maintenance does not require a bump, but delivered lookup changes do', () => fixture((root) => {
    initialize(root);
    const name = 'tonic-ui-tokens';
    const plugin = `plugins/${name}`;
    put(root, `${plugin}/.claude-plugin/plugin.json`, { ...manifest, name, skills: [`./skills/${name}`] });
    git(root, 'add', '.');
    git(root, 'commit', '-m', 'token plugin baseline');
    put(root, `${plugin}/scripts/inventory-freshness.json`, '{}');
    put(root, `${plugin}/scripts/generate-token-inventory.mjs`, 'maintenance');
    assert.deepEqual(validatePluginVersions(root, 'HEAD').changedPlugins, []);
    put(root, `${plugin}/skills/${name}/scripts/token-matcher.mjs`, 'lookup');
    assert.throws(() => validatePluginVersions(root, 'HEAD'), /token-matcher\.mjs/);
  }));

  test('deletion, rename and untracked assets are delivery changes; tests and root prose are not', () => fixture((root) => {
    const base = initialize(root);
    for (const path of ['tests/a.mjs', '__tests__/b.mjs', 'a.test.mjs', 'a.spec.js', 'README.md', 'CHANGELOG.md', 'LICENSE']) {
      put(root, `plugins/demo/${path}`, 'ignored');
    }
    assert.deepEqual(validatePluginVersions(root, base).changedPlugins, []);
    put(root, 'plugins/demo/assets/new.svg', 'asset');
    assert.throws(() => validatePluginVersions(root, base), /assets\/new.svg/);
    rmSync(join(root, 'plugins/demo/assets/new.svg'));
    git(root, 'mv', 'plugins/demo/reference.md', 'plugins/demo/moved.md');
    assert.throws(() => validatePluginVersions(root, base), /reference.md/);
  }));

  for (const [before, after, passes] of [['1.0.9', '1.0.10', true], ['1.9.0', '1.10.0', true], ['1.1.0', '1.0.9', false], ['1.0.0', '01.0.1', false], ['1.0.0', '1.0.1-beta', false]]) {
    test(`version comparison ${before} -> ${after}`, () => fixture((root) => {
      const base = initialize(root, before);
      put(root, 'plugins/demo/.claude-plugin/plugin.json', { ...manifest, version: after });
      if (passes) {
        assert.deepEqual(validatePluginVersions(root, base).changedPlugins, []);
      } else {
        assert.throws(() => validatePluginVersions(root, base));
      }
    }));
  }

  test('one net bump covers multiple commits but rejects a newer base collision', () => fixture((root) => {
    initialize(root);
    git(root, 'checkout', '-b', 'feature');
    put(root, 'plugins/demo/SKILL.md', 'first');
    put(root, 'plugins/demo/.claude-plugin/plugin.json', { ...manifest, version: '1.0.1' });
    git(root, 'add', '.');
    git(root, 'commit', '-m', 'first');
    put(root, 'plugins/demo/reference.md', 'second');
    git(root, 'add', '.');
    git(root, 'commit', '-m', 'second');
    const beforeValidation = readFileSync(join(root, 'plugins/demo/.claude-plugin/plugin.json'), 'utf8');
    const validated = validatePluginVersions(root, 'main');
    assert.deepEqual(validated.changedPlugins, ['demo']);
    assert.deepEqual(validated.versionReviews[0].candidates, { patch: '1.0.1', minor: '1.1.0', major: '2.0.0' });
    assert.deepEqual(validated.versionReviews[0].files, ['plugins/demo/SKILL.md', 'plugins/demo/reference.md']);
    assert.match(validated.versionReviews[0].guidance, /author review is required/);
    assert.equal(readFileSync(join(root, 'plugins/demo/.claude-plugin/plugin.json'), 'utf8'), beforeValidation);
    git(root, 'checkout', 'main');
    put(root, 'plugins/demo/.claude-plugin/plugin.json', { ...manifest, version: '1.0.1' });
    git(root, 'add', '.');
    git(root, 'commit', '-m', 'base bump');
    git(root, 'checkout', 'feature');
    assert.throws(() => validatePluginVersions(root, 'main'), /base 1.0.1, current 1.0.1/);
  }));

  test('reports all required bumps even when another plugin manifest is invalid', () => fixture((root) => {
    initialize(root);
    for (const name of ['other', 'broken']) {
      put(root, `plugins/${name}/.claude-plugin/plugin.json`, { ...manifest, name });
      put(root, `plugins/${name}/scripts/tool.mjs`, 'baseline');
    }
    git(root, 'add', '.');
    git(root, 'commit', '-m', 'add plugins');
    const base = git(root, 'rev-parse', 'HEAD');
    put(root, 'plugins/demo/SKILL.md', 'changed');
    put(root, 'plugins/other/scripts/tool.mjs', 'changed');
    put(root, 'plugins/broken/.claude-plugin/plugin.json', '{bad');
    const review = reviewPluginVersions(root, base);
    assert.deepEqual(review.versionReviews.filter((entry) => entry.bumpRequired).map((entry) => entry.plugin).sort(), ['demo', 'other']);
    assert.match(review.errors.join('\n'), /broken.*JSON/);
    assert.throws(() => validatePluginVersions(root, base), (error) => /demo/.test(error.message) && /other/.test(error.message) && /broken/.test(error.message));
  }));

  test('reports a version decrease even without changed delivery files', () => fixture((root) => {
    const base = initialize(root, '1.2.0');
    put(root, 'plugins/demo/.claude-plugin/plugin.json', { ...manifest, version: '1.1.0' });
    const review = reviewPluginVersions(root, base);
    assert.equal(review.versionReviews[0].bumpRequired, true);
    assert.deepEqual(review.versionReviews[0].files, ['plugins/demo/.claude-plugin/plugin.json']);
    assert.match(review.violations.join('\n'), /must not decrease/);
  }));

  test('new plugins, malformed baselines, missing refs and unrelated history', () => fixture((root) => {
    const base = initialize(root);
    put(root, 'plugins/new/.claude-plugin/plugin.json', { ...manifest, name: 'new' });
    assert.deepEqual(validatePluginVersions(root, base).newPlugins, ['new']);
    assert.throws(() => validatePluginVersions(root, 'missing-ref'));
    assert.throws(() => validatePluginVersions(root, ''));
    put(root, 'plugins/demo/.claude-plugin/plugin.json', '{bad');
    git(root, 'add', '.');
    git(root, 'commit', '-m', 'bad base');
    const bad = git(root, 'rev-parse', 'HEAD');
    put(root, 'plugins/demo/.claude-plugin/plugin.json', manifest);
    assert.throws(() => validatePluginVersions(root, bad), /JSON/);
    git(root, 'checkout', '--orphan', 'unrelated');
    git(root, 'add', '.');
    git(root, 'commit', '-m', 'unrelated');
    assert.throws(() => validatePluginVersions(root, base));
  }));

  test('manifest formatting does not count as delivery content', () => fixture((root) => {
    const base = initialize(root);
    put(root, 'plugins/demo/.claude-plugin/plugin.json', JSON.stringify({ author: manifest.author, description: manifest.description, version: manifest.version, name: manifest.name }));
    assert.deepEqual(validatePluginVersions(root, base).changedPlugins, []);
  }));

  test('plugin added independently on base still requires a collision-free delivery version', () => fixture((root) => {
    initialize(root);
    git(root, 'checkout', '-b', 'feature');
    put(root, 'plugins/new/.claude-plugin/plugin.json', { ...manifest, name: 'new' });
    git(root, 'add', '.');
    git(root, 'commit', '-m', 'feature plugin');
    git(root, 'checkout', 'main');
    put(root, 'plugins/new/.claude-plugin/plugin.json', { ...manifest, name: 'new' });
    git(root, 'add', '.');
    git(root, 'commit', '-m', 'base plugin');
    git(root, 'checkout', 'feature');
    assert.throws(() => validatePluginVersions(root, 'main'), /Plugin new: base 1.0.0, current 1.0.0/);
  }));
});
