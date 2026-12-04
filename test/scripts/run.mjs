import { spawnSync } from 'node:child_process';
import { globSync, lstatSync, statSync } from 'node:fs';
import { dirname, join, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));

// A discovery path never follows a symlinked directory out of the repository.
const hasDirectorySymlink = (directory) => {
  let current = root;
  for (const part of directory.split(sep)) {
    current = join(current, part);
    if (lstatSync(current).isSymbolicLink()) {
      return true;
    }
  }
  return false;
};

const nodePatterns = [
  // Repository maintenance scripts.
  'scripts/**/__tests__/*.test.mjs',
  // Contributor skills.
  'internal/skills/**/scripts/__tests__/*.test.mjs',
  // Plugins and their bundled skills.
  'plugins/**/__tests__/**/*.test.mjs',
  // Shared test infrastructure, excluding browser tests.
  'test/__tests__/*.test.mjs',
];

// Shell tests cover maintenance suites that drive Git and file operations.
const shellPatterns = [
  'scripts/**/__tests__/*.test.sh',
];

const discover = (patterns) => globSync(patterns, {
  cwd: root,
  exclude: ['**/node_modules', '**/node_modules/**'],
}).filter((file) => {
  const parts = file.split(sep);
  if (parts.some((part) => part.startsWith('.')) || hasDirectorySymlink(dirname(file))) {
    return false;
  }
  const path = join(root, file);
  const entry = lstatSync(path);
  return entry.isFile() || (entry.isSymbolicLink() && statSync(path).isFile());
}).sort();

const nodeFiles = discover(nodePatterns);
if (nodeFiles.length === 0) {
  throw new Error('No script tests found.');
}
const shellFiles = discover(shellPatterns);
if (shellFiles.length === 0) {
  throw new Error('No script shell tests found.');
}

const run = (command, args) => {
  const result = spawnSync(command, args, { cwd: root, stdio: 'inherit' });
  if (result.error) {
    console.error(result.error.message);
  }
  return result.status ?? 1;
};

const nodeStatus = run(process.execPath, [
  '--test', ...process.argv.slice(2), ...nodeFiles,
]);
let shellStatus = 0;
if (nodeStatus === 0) {
  for (const file of shellFiles) {
    shellStatus = run('bash', [file]);
    if (shellStatus !== 0) {
      break;
    }
  }
}
process.exitCode = nodeStatus || shellStatus;
