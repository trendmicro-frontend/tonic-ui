import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { isDeepStrictEqual } from 'node:util';

export function reviewPluginVersions(repoRoot, baseRef, commit) {
  if (typeof repoRoot !== 'string' || typeof baseRef !== 'string' || !baseRef.trim()) {
    throw new Error('repoRoot and a nonempty baseRef must be strings.');
  }
  const git = (...args) => execFileSync('git', args, { cwd: repoRoot, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  const base = git('rev-parse', '--verify', '--end-of-options', `${baseRef}^{commit}`).trim();
  const mergeBase = git('merge-base', commit ?? 'HEAD', base).trim();
  const paths = new Set(git('diff', '--no-ext-diff', '--name-only', '-z', '--no-renames',
    mergeBase, ...(commit ? [commit] : []), '--', 'plugins/').split('\0').filter(Boolean));
  if (!commit) {
    for (const file of git('ls-files', '--others', '--exclude-standard', '-z', '--', 'plugins/').split('\0')) {
      if (file) paths.add(file);
    }
  }
  const version = (value, name) => {
    if (typeof value !== 'string' || !/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(value)) {
      throw new Error(`Invalid plugin version: ${name}: ${value}`);
    }
    return value.split('.').map(BigInt);
  };
  const changedPlugins = [];
  const newPlugins = [];
  const versionReviews = [];
  const violations = [];
  const errors = [];
  const guidance = 'Choose patch for compatible fixes, minor for backward-compatible capabilities, or major for incompatible instructions, outputs or CLI contracts. A file diff cannot determine compatibility; author review is required.';
  if (commit && !paths.size) {
    return { base, changedPlugins, newPlugins, versionReviews, violations, errors };
  }
  const names = commit
    ? git('ls-tree', '-d', '--name-only', '-z', `${commit}:plugins`).split('\0')
    : readdirSync(join(repoRoot, 'plugins'), { withFileTypes: true }).filter(entry => entry.isDirectory()).map(entry => entry.name);
  for (const name of names) {
    if (!name || name.startsWith('.')) continue;
    const prefix = `plugins/${name}/`;
    const manifestPath = `${prefix}.claude-plugin/plugin.json`;
    try {
      const text = commit ? git('show', `${commit}:${manifestPath}`) : readFileSync(join(repoRoot, manifestPath), 'utf8');
      const current = JSON.parse(text);
      const currentVersion = version(current.version, name);
      const listing = git('ls-tree', '-z', base, '--', manifestPath);
      if (!listing) {
        newPlugins.push(name);
        continue;
      }
      const previous = JSON.parse(git('show', `${base}:${manifestPath}`));
      const previousVersion = version(previous.version, `${name} (base)`);
      let comparison = 0;
      for (let index = 0; index < 3; index += 1) {
        if (currentVersion[index] !== previousVersion[index]) {
          comparison = currentVersion[index] > previousVersion[index] ? 1 : -1;
          break;
        }
      }
      const triggers = [...paths].filter((path) => {
        if (!path.startsWith(prefix)) {
          return false;
        }
        const local = path.slice(prefix.length);
        // Token generation and CI fingerprints live outside the installed skill.
        if (name === 'tonic-ui-tokens' && local.startsWith('scripts/')) {
          return false;
        }
        const parts = local.split('/');
        if (parts.some((part) => part === 'tests' || part === '__tests__')
            || /\.(test|spec)\./.test(parts.at(-1))
            || ['README.md', 'CHANGELOG.md', 'LICENSE'].includes(local)) {
          return false;
        }
        if (path === manifestPath) {
          // Content changes follow the merge-base diff, not a newer base branch.
          if (!git('ls-tree', '-z', mergeBase, '--', manifestPath)) {
            return true;
          }
          const old = JSON.parse(git('show', `${mergeBase}:${manifestPath}`));
          const { version: oldVersion, ...oldContent } = old;
          const { version: newVersion, ...newContent } = current;
          return !isDeepStrictEqual(oldContent, newContent);
        }
        return true;
      }).sort();
      const bumpRequired = comparison < 0 || (triggers.length > 0 && comparison <= 0);
      if (triggers.length > 0) {
        changedPlugins.push(name);
      }
      if (triggers.length > 0 || comparison < 0) {
        const [major, minor, patch] = previousVersion;
        versionReviews.push({
          plugin: name,
          baseVersion: previous.version,
          currentVersion: current.version,
          files: triggers.length > 0 ? triggers : [manifestPath],
          candidates: { patch: `${major}.${minor}.${patch + 1n}`, minor: `${major}.${minor + 1n}.0`, major: `${major + 1n}.0.0` },
          guidance,
          bumpRequired,
        });
      }
      if (triggers.length > 0 && comparison <= 0) {
        violations.push(`Plugin ${name}: base ${previous.version}, current ${current.version}; files: ${triggers.join(', ')}. Increase manifest.version, then run node scripts/plugins/sync-plugin-marketplace-metadata.mjs --write. ${guidance}`);
      } else if (comparison < 0) {
        violations.push(`Plugin ${name}: base ${previous.version}, current ${current.version}. Plugin versions must not decrease; increase manifest.version above the PR base. ${guidance}`);
      }
    } catch (error) {
      const message = `Plugin ${name}: ${error.message}`;
      errors.push(message);
      violations.push(message);
    }
  }
  return { base, changedPlugins: changedPlugins.sort(), newPlugins: newPlugins.sort(), versionReviews, violations, errors };
}

export function validatePluginVersions(repoRoot, baseRef) {
  const review = reviewPluginVersions(repoRoot, baseRef);
  if (review.violations.length > 0) {
    throw new Error(review.violations.join('\n'));
  }
  return { base: review.base, changedPlugins: review.changedPlugins, newPlugins: review.newPlugins, versionReviews: review.versionReviews };
}
