import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { evaluate } from './lib/evaluate.mjs';
import { validateSkills } from './validate-skills.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const directory = 'internal/skills';
const usage = `yarn eval-skills (--skill NAME | --changed REF | --compare REF | --all)
  [--case NAME] [--mode behavior|routing] [--client omp|claude|codex] [--model ID] [--judge ID] [--dry-run]`;
const string = { type: 'string' };
const flag = { type: 'boolean' };

function git(...args) {
  return execFileSync('git', args, { cwd: root, encoding: 'utf8' });
}

function revision(ref) {
  return git('rev-parse', '--verify', '--end-of-options', `${ref}^{commit}`).trim();
}

function changedSkills(base) {
  const paths = git('diff', '--no-renames', '--name-only', '-z', base, '--', directory)
    + git('ls-files', '--others', '--exclude-standard', '-z', '--', directory);
  return new Set(paths.split('\0').map(path => path.split('/')[2]));
}

// Compare the same current cases on both sides. Never load historical answer keys.
function snapshot(base) {
  const paths = base
    ? git('ls-tree', '-rz', '--name-only', base, '--', directory).split('\0')
    : readdirSync(join(root, directory), { recursive: true, withFileTypes: true })
      .filter(entry => entry.isFile())
      .map(entry => relative(root, join(entry.parentPath, entry.name)));
  const skills = new Map();
  for (const path of paths.sort()) {
    const match = path.match(/^internal\/skills\/([^/]+)\/(SKILL\.md|references\/.+\.md)$/);
    if (!match) continue;
    const [, name, file] = match;
    if (!skills.has(name)) skills.set(name, {});
    skills.get(name)[file] = base ? git('show', `${base}:${path}`) : readFileSync(join(root, path), 'utf8');
  }
  for (const [name, docs] of skills) {
    if (!docs['SKILL.md']?.trim()) throw new Error(`Missing SKILL.md for ${name}`);
  }
  return skills;
}

// Resolve direct sibling references within this snapshot, never from the other revision.
export function instructions(skills, name) {
  const docs = { ...skills.get(name) };
  for (const [, sibling, file] of docs['SKILL.md'].matchAll(/\]\(\.\.\/([\w-]+)\/(references\/[\w./-]+\.md)(?:#[^)]*)?\)/g)) {
    const text = skills.get(sibling)?.[file];
    if (!text) throw new Error('Missing reference: ' + sibling + '/' + file);
    docs['../' + sibling + '/' + file] = text;
  }
  return docs;
}

function catalog(skills) {
  return Object.fromEntries(Array.from(skills, ([name, docs]) => {
    const header = docs['SKILL.md'].split(/^---\s*$/m)[1];
    const description = header?.match(/^description:[ \t]*(.*(?:\r?\n[ \t]+.+)*)/m)?.[1];
    if (!description) throw new Error(`Missing description for ${name}`);
    return [name, description];
  }));
}

function select(options, skills, changed) {
  const cases = [];
  const name = options.skill;
  if (name && !skills.has(name) && !skills.has(`tonic-ui-${name}`)) throw new Error(`Unknown skill: ${name}`);
  for (const skill of skills.keys()) {
    if (name && skill !== name && skill !== `tonic-ui-${name}`) continue;
    if (changed && !changed.has(skill)) continue;
    const dir = join(root, directory, skill);
    const path = join(dir, 'evals/evals.json');
    if (!existsSync(path)) throw new Error(`No evals for ${skill}`);
    for (const item of JSON.parse(readFileSync(path, 'utf8')).evals) {
      if (options.case && item.name !== options.case) continue;
      if (item.files.length) throw new Error(`${skill}/${item.name}: file inputs are not supported in blind mode`);
      cases.push({ ...item, skill });
    }
  }
  if (!cases.length && (options.case || !changed)) throw new Error('No matching cases');
  return cases;
}

export function run(args, ask) {
  const { values: options } = parseArgs({ args, options: {
    skill: string, case: string, changed: string, compare: string, mode: string, client: string, model: string,
    judge: string, all: flag, 'dry-run': flag,
  } });
  if (Object.values(options).includes('') || !(options.skill || options.changed || options.compare || options.all)
    || (options.all && (options.skill || options.changed)) || (options.case && !options.skill)
    || !['behavior', 'routing'].includes(options.mode ?? 'behavior')) throw new Error(usage);
  options.client ??= 'omp';
  if (!['omp', 'claude', 'codex'].includes(options.client)) throw new Error(usage);
  options.routing = options.mode === 'routing';
  if (options.routing && options.judge) throw new Error('Routing uses exact matching, not a judge');
  const base = options.compare && revision(options.compare);
  const filter = options.changed ? revision(options.changed) : (!options.skill && !options.all && base);
  validateSkills(root);
  const current = snapshot();
  const cases = select(options, current, filter && changedSkills(filter));
  const before = base && snapshot(base);
  const currentCatalog = options.routing && catalog(current);
  const baseCatalog = options.routing && before && catalog(before);
  const report = {
    client: options.client, mode: options.mode ?? 'behavior', model: options.model ?? 'client default',
    judge: options.routing ? undefined : options.judge ?? options.model ?? 'client default',
    base, dryRun: Boolean(options['dry-run']), results: [],
  };
  for (const item of cases) {
    const row = { skill: item.skill, case: item.name };
    report.results.push(row);
    if (before && !before.has(item.skill)) row.change = 'new';
    if (report.dryRun) continue;
    try {
      if (before?.has(item.skill)) row.before = evaluate(item, baseCatalog || instructions(before, item.skill), options, ask);
      row.current = evaluate(item, currentCatalog || instructions(current, item.skill), options, ask);
    } catch (error) {
      throw new Error(`${item.skill}/${item.name}: ${error.message}`, { cause: error });
    }
    if (row.before) {
      row.change = row.before.pass === row.current.pass ? 'unchanged' : row.current.pass ? 'improved' : 'regressed';
    }
  }
  report.failed = report.results.filter(row => row.current?.pass === false).length;
  return report;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const report = run(process.argv.slice(2));
    console.log(JSON.stringify(report, null, 2));
    if (report.failed) process.exitCode = 1;
  } catch (error) {
    console.error(error.message);
    process.exitCode = 2;
  }
}
