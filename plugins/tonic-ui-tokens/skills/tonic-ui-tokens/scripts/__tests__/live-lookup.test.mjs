import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { createTokenMatcher } from '../token-matcher.mjs';

const asset = (name) => JSON.parse(readFileSync(new URL(`../../assets/${name}`, import.meta.url), 'utf8'));
const inventory = asset('tokens.json');
const relations = asset('token-relations.json');
const libraries = ['foundations', 'semantic'].map((name) => asset(`figma-variables/${name}.json`));
const matcher = createTokenMatcher({ inventory, relations, figmaVariables: libraries });
const script = fileURLToPath(new URL('../lookup-tokens.mjs', import.meta.url));

test('public focus token retains its path', () => {
  const [focus] = matcher.matchThemeTokens('component.keyboardFocused.outerFocusRing').results;
  assert.equal(focus.path, 'color.component.keyboardFocused.outerFocusRing');
  assert.equal(focus.visibility, 'public');
  assert.equal(focus.cssVariable, '--tonic-color-component-keyboardFocused-outerFocusRing');
});

test('retains flat application colors and numeric zero radius without a shadow default', () => {
  const [blue] = matcher.matchThemeTokens('blue:60').results;
  assert.equal(blue.path, 'color.blue:60');
  assert.equal(blue.kind, 'legacy');
  assert.equal(blue.raw, '#1e5ede');
  assert.equal(blue.cssVariable, '--tonic-color-blue_60');
  const [radius] = matcher.matchThemeTokens('radius.none').results;
  assert.equal(radius.cssVariable, '--tonic-radius-none');
  assert.equal(radius.raw, 0);
  assert.deepEqual(matcher.matchThemeTokens('shadow.none').results, []);
});

test('opaque gradients resolve to chart colors without implying design review', () => {
  const [record] = matcher.matchThemeTokens('color.riskLevel.high.gradient.opaque').results;
  const [chart] = matcher.matchThemeTokens('color.riskLevel.high.chart').results;
  assert.equal(record.resolutionStatus, 'verified');
  assert.deepEqual(record.values, chart.values);
  assert.equal(record.correspondence.status, 'unreviewed');
  assert.deepEqual(record.figmaVariables, []);
  assert.equal(Object.hasOwn(record, 'status'), false);
});

test('wildcard and exact paths retain composite border keys and units', () => {
  const [style, width] = matcher.matchThemeTokens('border.1.*').results;
  assert.equal(style.path, 'border.1.borderStyle');
  assert.equal(style.values.dark, 'solid');
  assert.equal(width.path, 'border.1.borderWidth');
  assert.equal(width.values.dark, '1q');
  assert.equal(width.values.light, '1q');
  assert.deepEqual(matcher.matchThemeTokens('1.borderWidth').results, [width]);
  assert.deepEqual(matcher.matchThemeTokens("border.1.borderWidth").results, [width]);
});

test('unknown tokens and variables return empty envelopes without fabricating values', () => {
  for (const args of [
    ['--theme-token', 'component.nonexistent.token'],
    ['--figma-variable', 'semantic:not-a-variable'],
  ]) {
    const execution = spawnSync(process.execPath, [script, ...args], { encoding: 'utf8' });
    assert.equal(execution.status, 0, execution.stderr);
    assert.equal(execution.stderr, '');
    const output = JSON.parse(execution.stdout);
    assert.deepEqual(output.results, []);
    assert.equal(output.meta.variableRelationCoverage, 'partial');
  }
});

test('selectors must be nonempty and the CLI accepts exactly one', () => {
  for (const selector of [null, undefined, 1, {}, '', '  ']) {
    assert.throws(() => matcher.matchThemeTokens(selector), /Selector must be a nonempty string/);
    assert.throws(() => matcher.matchFigmaVariables(selector), /Selector must be a nonempty string/);
  }
  const execution = spawnSync(process.execPath, [
    script, '--theme-token', 'color.text.primary', '--figma-variable', '',
  ], { encoding: 'utf8' });
  assert.notEqual(execution.status, 0);
  assert.equal(execution.stdout, '');
  assert.match(execution.stderr, /exactly one/i);
});
