import { spawnSync } from 'node:child_process';
import { readFileSync, realpathSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const progressReporter = fileURLToPath(new URL('./jest-progress-reporter.cjs', import.meta.url));

export function runWorkspaces({ cwd = root, args = [], spawn = spawnSync, log = console.log, error = console.error } = {}) {
  const list = spawn('yarn', ['workspaces', 'list', '--json'], { cwd, encoding: 'utf8' });
  if (list.error || list.status !== 0) {
    error(list.error?.message || list.stderr || 'Failed to list workspaces');
    return list.status || 1;
  }

  const workspaces = list.stdout.trim().split('\n').filter(Boolean)
    .map(line => JSON.parse(line))
    .filter(({ location }) => location !== '.')
    .filter(({ location }) => {
      const manifest = JSON.parse(readFileSync(join(cwd, location, 'package.json'), 'utf8'));
      return Object.hasOwn(manifest.scripts || {}, 'test');
    });

  for (const [index, workspace] of workspaces.entries()) {
    const label = `WORKSPACE [${index + 1}/${workspaces.length}] ${workspace.name}`;
    const separator = '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━';
    log(`\n${separator}\n${label}\n${separator}\n`);
    const manifest = JSON.parse(readFileSync(join(cwd, workspace.location, 'package.json'), 'utf8'));
    const usesJest = Object.hasOwn(manifest.dependencies || {}, 'jest') || Object.hasOwn(manifest.devDependencies || {}, 'jest');
    // Jest workspaces get the progress reporter (streaming, colors, verbose
    // details preserved); `summary` keeps the end-of-run summary, including
    // its re-printed FAIL headers for >20 suites. Non-Jest test scripts run
    // unchanged.
    const testArgs = usesJest
      ? ['workspace', workspace.name, 'run', 'test', '--reporters', progressReporter, '--reporters=summary', ...args]
      : ['workspace', workspace.name, 'run', 'test', ...args];
    const result = spawn('yarn', testArgs, { cwd, stdio: 'inherit' });
    if (result.error || result.status !== 0) {
      if (result.error) error(result.error.message);
      error(`\n${label} — failed`);
      return result.status || 1;
    }
    log(`\n${label} — passed`);
  }
  return 0;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === realpathSync(process.argv[1])) {
  process.exitCode = runWorkspaces({ args: process.argv.slice(2) });
}
