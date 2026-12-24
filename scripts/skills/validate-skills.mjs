#!/usr/bin/env node
import { existsSync, lstatSync, readFileSync, readdirSync, readlinkSync, realpathSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import { localMarkdownLinks, markdownFiles } from './lib/markdown-resources.mjs';

const require = createRequire(import.meta.url);
const { parse: parseYaml } = require('yaml');
const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const assert = (condition, message) => { if (!condition) throw new Error(message); };

/** Contributor skills live under internal/skills; plugin skills are discovered under plugins/<name>/skills. */
export const CONTRIBUTOR_SKILLS = ['tonic-ui-component-review', 'tonic-ui-conventions', 'tonic-ui-icon-design', 'tonic-ui-plan', 'tonic-ui-pr', 'tonic-ui-pr-review-comment', 'tonic-ui-slots', 'tonic-ui-sx', 'tonic-ui-technical-writing', 'tonic-ui-theme-review', 'tonic-ui-tokens-maintenance', 'tonic-ui-types', 'tonic-ui-version'].sort();

function validateEvals(directory, name, errors) {
  const path = join(directory, 'evals/evals.json');
  if (!existsSync(path)) return;
  let data;
  try {
    data = JSON.parse(readFileSync(path, 'utf8'));
    if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('expected a JSON object');
  } catch (error) {
    errors.push(`Invalid or missing JSON ${path}: ${error.message}`);
    return;
  }
  if (data.skill_name !== name) errors.push(`${path}: wrong skill_name`);
  if (!Array.isArray(data.evals) || !data.evals.length) {
    errors.push(`${path}: evals must be a nonempty array`);
    return;
  }
  const ids = new Set();
  const names = new Set();
  for (const [index, item] of data.evals.entries()) {
    const label = `${path}: evals[${index}]`;
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      errors.push(`${label} must be an object`);
      continue;
    }
    if (!Number.isInteger(item.id) || item.id < 0) {
      errors.push(`${label}.id must be a nonnegative integer`);
    } else if (ids.has(item.id)) {
      errors.push(`${label}: duplicate id ${item.id}`);
    } else {
      ids.add(item.id);
    }
    for (const field of ['name', 'prompt', 'expected_output']) {
      if (typeof item[field] !== 'string' || !item[field].trim()) {
        errors.push(`${label}.${field} must be a nonempty string`);
      }
    }
    if (typeof item.name === 'string') {
      if (names.has(item.name)) errors.push(`${label}: duplicate name ${item.name}`);
      names.add(item.name);
    }
    if (!Array.isArray(item.files) || item.files.some(file => typeof file !== 'string')) {
      errors.push(`${label}.files must be an array of strings`);
    }
  }
}

function validateSkill(root, name, directory) {
  const skillPath = join(directory, 'SKILL.md');
  assert(existsSync(skillPath), `Missing skill entry: ${relative(root, skillPath)}`);
  const content = readFileSync(skillPath, 'utf8');
  const frontmatter = content.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  assert(frontmatter, `Missing skill frontmatter: ${name}`);
  const metadata = parseYaml(frontmatter[1]);
  assert(metadata?.name === name && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name) && name.length <= 64, `Invalid skill name: ${name}`);
  assert(typeof metadata.description === 'string' && metadata.description.trim().length > 0 && metadata.description.length <= 1024, `Invalid description: ${name}`);
  assert(content.split('\n').length <= 500, `Skill exceeds 500 lines: ${name}`);
  if (metadata.metadata) {
    assert(Object.values(metadata.metadata).every((value) => typeof value === 'string'), `Custom metadata must contain strings: ${name}`);
  }
  assert(!metadata['allowed-tools'] && metadata['disable-model-invocation'] === undefined, `Host-specific skill controls: ${name}`);
  for (const markdownFile of markdownFiles(directory)) {
    for (const link of localMarkdownLinks(markdownFile)) {
      const target = resolve(dirname(markdownFile), link);
      assert(existsSync(target), `Missing linked skill resource: ${relative(root, markdownFile)} -> ${link}`);
    }
  }
  const evalErrors = [];
  validateEvals(directory, name, evalErrors);
  assert(evalErrors.length === 0, evalErrors.join('\n'));
}

function validateAdapters(root, name, directory) {
  for (const platform of ['.agents', '.claude']) {
    const adapter = join(root, platform, 'skills', name);
    const stats = lstatSync(adapter, { throwIfNoEntry: false });
    assert(stats?.isSymbolicLink() && readlinkSync(adapter) === `../../internal/skills/${name}`, `Invalid ${platform} adapter: ${name}`);
    assert(existsSync(adapter) && realpathSync(adapter) === realpathSync(directory), `Adapter does not resolve canonical source: ${name}`);
  }
}

export function validateSkills(root) {
  const skillsRoot = join(root, 'internal/skills');
  const pluginsRoot = join(root, 'plugins');
  assert(!lstatSync(join(root, 'skills'), { throwIfNoEntry: false }), 'Obsolete root skills directory remains.');
  assert(lstatSync(skillsRoot, { throwIfNoEntry: false })?.isDirectory(), 'Contributor skills must be a physical directory.');
  const directories = readdirSync(skillsRoot)
    .filter((name) => !name.startsWith('.') && lstatSync(join(skillsRoot, name)).isDirectory())
    .sort();
  assert(isDeepStrictEqual(directories, CONTRIBUTOR_SKILLS), 'Unexpected physical directories in internal/skills.');
  for (const platform of ['.agents', '.claude']) {
    assert(isDeepStrictEqual(readdirSync(join(root, platform, 'skills')).sort(), CONTRIBUTOR_SKILLS), `Native adapters must contain only contributor skills in ${platform}.`);
  }
  for (const name of CONTRIBUTOR_SKILLS) {
    const directory = join(skillsRoot, name);
    validateSkill(root, name, directory);
    validateAdapters(root, name, directory);
  }
  let pluginSkills = 0;
  if (existsSync(pluginsRoot)) {
    for (const plugin of readdirSync(pluginsRoot, { withFileTypes: true })) {
      if (plugin.name.startsWith('.') || !plugin.isDirectory()) {
        continue;
      }
      const bundledRoot = join(pluginsRoot, plugin.name, 'skills');
      if (!existsSync(bundledRoot)) {
        continue;
      }
      for (const entry of readdirSync(bundledRoot, { withFileTypes: true })) {
        if (entry.name.startsWith('.') || (!entry.isDirectory() && !(entry.isSymbolicLink() && statSync(join(bundledRoot, entry.name)).isDirectory()))) {
          continue;
        }
        validateSkill(root, entry.name, join(bundledRoot, entry.name));
        pluginSkills += 1;
      }
    }
  }
  return { contributorSkills: CONTRIBUTOR_SKILLS.length, pluginSkills, adapters: 'canonical-relative-links' };
}

const invokedDirectly = import.meta.main
  ?? (typeof process.argv[1] === 'string' && resolve(process.argv[1]) === fileURLToPath(import.meta.url));
if (invokedDirectly) {
  try {
    console.log(JSON.stringify(validateSkills(repoRoot)));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
