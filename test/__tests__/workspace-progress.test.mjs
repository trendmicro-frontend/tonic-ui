import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { cpSync, mkdtempSync, mkdirSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import { runWorkspaces } from '../../scripts/test-workspaces.mjs';

const setup = (t) => {
  const cwd = realpathSync(mkdtempSync(join(tmpdir(), 'workspace-progress-')));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const workspaces = [
    ['a', { test: 'test-a' }, { jest: '^29.0.0' }],
    ['skip', {}, {}],
    ['b', { test: 'test-b' }, { jest: '^29.0.0' }],
    ['plain', { test: 'test-plain' }, {}],
  ];
  for (const [name, scripts, devDependencies] of workspaces) {
    mkdirSync(join(cwd, name));
    writeFileSync(join(cwd, name, 'package.json'), JSON.stringify({ name, scripts, devDependencies }));
  }
  const stdout = [{ location: '.', name: 'root' }, ...workspaces.map(([name]) => ({ location: name, name }))].map(JSON.stringify).join('\n');
  return { cwd, stdout };
};

const reporterPath = fileURLToPath(new URL('../../scripts/jest-progress-reporter.cjs', import.meta.url));
const heading = (index, name) => `\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\nWORKSPACE [${index}/3] ${name}\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;

test('injects progress reporter only for jest workspaces and forwards arguments', t => {
  const { cwd, stdout } = setup(t);
  const calls = [], messages = [];
  const spawn = (command, args, options) => {
    calls.push([command, args, options]);
    return calls.length === 1 ? { status: 0, stdout } : { status: 0 };
  };
  assert.equal(runWorkspaces({ cwd, args: ['--verbose'], spawn, log: m => messages.push(m) }), 0);
  assert.deepEqual(messages, [heading(1, 'a'), '\nWORKSPACE [1/3] a — passed', heading(2, 'b'), '\nWORKSPACE [2/3] b — passed', heading(3, 'plain'), '\nWORKSPACE [3/3] plain — passed']);
  assert.deepEqual(calls.slice(1).map(call => call[1]), [
    ['workspace', 'a', 'run', 'test', '--reporters', reporterPath, '--reporters=summary', '--verbose'],
    ['workspace', 'b', 'run', 'test', '--reporters', reporterPath, '--reporters=summary', '--verbose'],
    ['workspace', 'plain', 'run', 'test', '--verbose'],
  ]);
  assert.ok(calls.slice(1).every(call => call[2].stdio === 'inherit'));
});

test('returns the failing status and stops before later workspaces', t => {
  const { cwd, stdout } = setup(t);
  const calls = [], messages = [];
  const spawn = (command, args) => {
    calls.push(args);
    return calls.length === 1 ? { status: 0, stdout } : { status: 7 };
  };
  assert.equal(runWorkspaces({ cwd, spawn, log: m => messages.push(m), error: m => messages.push(m) }), 7);
  assert.deepEqual(messages, [heading(1, 'a'), '\nWORKSPACE [1/3] a — failed']);
  assert.equal(calls.length, 2);
});

test('reports workspace discovery failures without starting tests', t => {
  const { cwd } = setup(t);
  const messages = [];
  assert.equal(runWorkspaces({ cwd, spawn: () => ({ status: 3, stderr: 'discovery failed' }), error: m => messages.push(m) }), 3);
  assert.deepEqual(messages, ['discovery failed']);
});

const pipelineFixture = (t) => {
  const { cwd } = setup(t);
  mkdirSync(join(cwd, 'scripts'));
  mkdirSync(join(cwd, 'bin'));
  cpSync(fileURLToPath(new URL('../../scripts/test-workspaces.mjs', import.meta.url)), join(cwd, 'scripts/test-workspaces.mjs'));
  writeFileSync(join(cwd, 'bin/yarn'), `#!/usr/bin/env node
if (process.argv[2] === 'workspaces') {
  for (const name of ['a', 'skip', 'b', 'plain']) console.log(JSON.stringify({ name, location: name }));
} else if (process.env.FAIL_WORKSPACE) {
  console.log('WORKSPACE_FAILED');
  process.exitCode = 7;
} else if (process.argv[3] === 'a') {
  console.log('ARGS:' + process.argv.slice(2).join(' '));
  console.log('WORKSPACE_WAITING');
  process.stdin.once('data', () => { console.log('WORKSPACE_RELEASED'); process.exit(0); });
} else {
  console.log('ARGS:' + process.argv.slice(2).join(' '));
}
`, { mode: 0o755 });
  const log = join(cwd, 'workspace.log');
  const run = (fail = false, entry = join(cwd, 'scripts/test-workspaces.mjs')) => spawn('bash', ['-o', 'pipefail', '-c', '"$1" "$2" --verbose 2>&1 | tee "$3"', 'test-pipeline', process.execPath, entry, log], {
    cwd,
    env: { ...process.env, PATH: [join(cwd, 'bin'), process.env.PATH].join(delimiter), FAIL_WORKSPACE: fail ? '1' : '' },
    stdio: ['pipe', 'pipe', 'pipe'],
    signal: AbortSignal.timeout(10000),
  });
  return { cwd, log, run };
};

test('injects the reporter through tee before the test process finishes', async t => {
  const { log, run } = pipelineFixture(t);
  const child = run();
  t.after(() => child.kill());
  let output = '';
  let beforeRelease = false;
  child.stdout.setEncoding('utf8');
  child.stdout.on('data', chunk => {
    output += chunk;
    if (!beforeRelease && output.includes('WORKSPACE_WAITING')) {
      beforeRelease = output.includes(heading(1, 'a')) && /--reporters .*jest-progress-reporter\.cjs/.test(output) && output.includes('--reporters=summary');
      child.stdin.end('continue\n');
    }
  });
  const [code] = await once(child, 'close');
  assert.equal(code, 0, output);
  assert.equal(beforeRelease, true, output);
  assert.match(output, /\[3\/3\] plain — passed/);
  assert.doesNotMatch(output, /ARGS:workspace plain run test --reporters/);
  assert.equal(readFileSync(log, 'utf8'), output);
});

test('propagates a workspace failure through the tee pipeline', async t => {
  const { log, run } = pipelineFixture(t);
  const child = run(true);
  t.after(() => child.kill());
  let output = '';
  child.stdout.setEncoding('utf8');
  child.stdout.on('data', chunk => { output += chunk; });
  const [code] = await once(child, 'close');
  assert.equal(code, 7, output);
  assert.match(output, /\[1\/3\] a — failed/);
  assert.doesNotMatch(output, /\[2\/3\]/);
  assert.equal(readFileSync(log, 'utf8'), output);
});

test('executes and propagates failure when invoked through a symlink', async t => {
  const { cwd, run } = pipelineFixture(t);
  const entry = join(cwd, 'runner-link.mjs');
  symlinkSync(join(cwd, 'scripts/test-workspaces.mjs'), entry);
  const child = run(true, entry);
  t.after(() => child.kill());
  let output = '';
  child.stdout.setEncoding('utf8');
  child.stdout.on('data', chunk => { output += chunk; });
  const [code] = await once(child, 'close');
  assert.equal(code, 7, output);
  assert.match(output, /\[1\/3\] a — failed/);
});
