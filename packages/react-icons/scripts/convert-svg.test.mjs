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

test('rejects incomplete geometry but accepts usable non-path artwork', () => {
  for (const svg of ['<circle/>', '<circle r="0"/>', '<rect width="0" height="0"/>', '<rect width="2"/>', '<ellipse/>', '<ellipse rx="auto" ry="auto"/>', '<ellipse rx="0" ry="3"/>', '<ellipse rx="3" ry="0"/>', '<line/>', '<polygon points="1,2"/>', '<polyline/>', '<use/>']) {
    assert.throws(() => convert(svg), /visible SVG geometry/, svg);
  }
  for (const svg of ['<ellipse rx="3"/>', '<ellipse ry="3"/>', '<ellipse rx="auto" ry="3"/>', '<ellipse rx="3" ry="auto"/>', '<ellipse rx="2" ry="3"/>', '<line x2="3" stroke="currentColor"/>', '<polygon points="0,0 2,3 4,0"/>', '<polyline points="0,0 2,3"/>']) {
    assert.equal(tag(parseExpression(convert(svg).code, { plugins: ['jsx'] })), svg.slice(1, svg.indexOf(' ')));
  }
  const { code } = convert('<defs><circle id="dot" r="4"/></defs><use href="#dot"/>');
  const [defs, use] = children(parseExpression(code, { plugins: ['jsx'] }));
  assert.equal(scopedValue(use, 'href'), '#' + scopedValue(children(defs)[0], 'id'));
});

test('rejects unsupported paint fallbacks and missing references', () => {
  assert.throws(() => convert('<circle r="4" fill="url(#missing) red"/>'), /Unsupported SVG URL/);
  assert.throws(() => convert('<circle r="4" filter="url( #missing )"/>'), /missing SVG id/);
});

test('rejects empty artwork, fixed colors and broken local references', () => {
  assert.throws(() => convert('<defs><circle r="8"/></defs>'), /visible SVG geometry/);
  assert.throws(() => convert('<g><path d=""/></g>'), /visible SVG geometry/);
  assert.throws(() => convert('<circle r="4" fill="red"/>'), /fixed fill/);
  assert.throws(() => convert('<circle r="4" fill="none" stroke="red"/>'), /fixed stroke/);
  assert.throws(() => convert('<circle r="4" filter="url(#missing)"/>'), /missing SVG id/);
  assert.throws(() => convert('<circle id="a" r="1"/><circle id="a" r="2"/>'), /Duplicate SVG id/);
});
