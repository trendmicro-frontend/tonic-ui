import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseExpression } from '@babel/parser';
import { convertSvg } from './convert-svg.mjs';

const convert = (content) => convertSvg(`<svg viewBox="0 0 20 20">${content}</svg>`, 'sample.svg');

const children = node => node.children.filter(child => child.type === 'JSXElement');
const tag = node => node.openingElement.name.name;
const attribute = (node, name) => node.openingElement.attributes.find(attr => attr.name.name === name)?.value;
const scopedValue = (node, name) => {
  const { expressions, quasis } = attribute(node, name).expression;
  assert.deepEqual(expressions.map(expr => expr.name), ['id']);
  return quasis.map(part => part.value.cooked).join('instance');
};

test('preserves native geometry, transforms and explicit opacity without adding a fill', () => {
  const { code, scoped } = convert('<g transform="translate(1 2)"><circle r="4" fill-opacity="0.88"/><path d="M1 2H4" fill="none" stroke="currentColor"/></g>');
  assert.equal(scoped, false);
  const group = parseExpression(code, { plugins: ['jsx'] });
  assert.equal(tag(group), 'g');
  assert.equal(attribute(group, 'transform').value, 'translate(1 2)');
  const [circle, path] = children(group);
  assert.equal(tag(circle), 'circle');
  assert.equal(attribute(circle, 'r').value, '4');
  assert.equal(attribute(circle, 'fillOpacity').value, '0.88');
  assert.equal(attribute(circle, 'fill'), undefined);
  assert.equal(tag(path), 'path');
  assert.equal(attribute(path, 'd').value, 'M1 2H4');
  assert.equal(attribute(path, 'fill').value, 'none');
  assert.equal(attribute(path, 'stroke').value, 'currentColor');
});

for (const url of ['url(#edge)', 'url( #edge )']) {
  test('scopes the clip definition and reference: ' + url, () => {
    const { code, scoped } = convert(`<defs><clipPath id="edge"><rect width="8" height="8"/></clipPath></defs><circle r="6" clip-path="${url}"/>`);
    assert.equal(scoped, true);
    const [defs, circle] = children(parseExpression(code, { plugins: ['jsx'] }));
    assert.equal(tag(defs), 'defs');
    const [clip] = children(defs);
    assert.equal(tag(clip), 'clipPath');
    assert.equal(tag(children(clip)[0]), 'rect');
    const id = scopedValue(clip, 'id');
    assert.equal(id, 'instance-edge');
    assert.equal(tag(circle), 'circle');
    assert.equal(scopedValue(circle, 'clipPath'), 'url(#' + id + ')');
  });
}

test('preserves nested geometry without interpreting dimensions', () => {
  const { code } = convert('<g><ellipse rx="calc(50% - 1px)"/></g>');
  const [ellipse] = children(parseExpression(code, { plugins: ['jsx'] }));
  assert.equal(tag(ellipse), 'ellipse');
  assert.equal(attribute(ellipse, 'rx').value, 'calc(50% - 1px)');
});

test('scopes use references to local definitions', () => {
  const { code } = convert('<defs><circle id="dot" r="4"/></defs><use href="#dot"/>');
  const [defs, use] = children(parseExpression(code, { plugins: ['jsx'] }));
  assert.equal(scopedValue(use, 'href'), '#' + scopedValue(children(defs)[0], 'id'));
});

test('rejects unsupported paint fallbacks and missing references', () => {
  assert.throws(() => convert('<circle r="4" fill="url(#missing) red"/>'), /Unsupported SVG URL/);
  assert.throws(() => convert('<circle r="4" filter="url( #missing )"/>'), /missing SVG id/);
});

test('inherits fixed fills and maps strokes without changing unpainted geometry', () => {
  const { code } = convert('<g><circle r="4" fill="white" stroke="red"/><path d="M1 2H4" fill="none" stroke="none"/><g fill="none"><rect width="2" height="3" fill="#222"/></g></g>');
  const [circle, path, group] = children(parseExpression(code, { plugins: ['jsx'] }));
  assert.equal(attribute(circle, 'fill'), undefined);
  assert.equal(attribute(circle, 'stroke').value, 'currentColor');
  assert.equal(attribute(path, 'fill').value, 'none');
  assert.equal(attribute(path, 'stroke').value, 'none');
  assert.equal(attribute(children(group)[0], 'fill').value, 'currentColor');
});

test('keeps local paint servers and explicit currentColor', () => {
  const { code } = convert('<defs><linearGradient id="ink"/></defs><circle r="4" fill="url(#ink)" stroke="currentColor"/>');
  const [defs, circle] = children(parseExpression(code, { plugins: ['jsx'] }));
  assert.equal(scopedValue(circle, 'fill'), 'url(#' + scopedValue(children(defs)[0], 'id') + ')');
  assert.equal(attribute(circle, 'stroke').value, 'currentColor');
});

test('keeps legacy column artwork opaque without changing new exports', () => {
  const svg = '<svg fill="none"><path d="M0 0H4V4Z" fill="black" fill-opacity="0.8"/></svg>';
  const legacy = parseExpression(convertSvg(svg, 'column-add.svg').code, { plugins: ['jsx'] });
  assert.equal(tag(legacy), 'path');
  assert.equal(attribute(legacy, 'fill'), undefined);
  assert.equal(attribute(legacy, 'fillOpacity'), undefined);
  const fresh = parseExpression(convertSvg(svg, 'new.svg').code, { plugins: ['jsx'] });
  assert.equal(attribute(fresh, 'fillOpacity').value, '0.8');
});

test('rejects empty artwork and broken local references', () => {
  for (const content of ['', '<g/>', '<defs><circle r="8"/></defs>']) {
    assert.throws(() => convert(content), /SVG geometry outside definitions/);
  }
  assert.throws(() => convert('<circle r="4" filter="url(#missing)"/>'), /missing SVG id/);
  assert.throws(() => convert('<circle id="a" r="1"/><circle id="a" r="2"/>'), /Duplicate SVG id/);
});
