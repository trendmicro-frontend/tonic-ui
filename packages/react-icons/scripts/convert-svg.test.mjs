import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseExpression } from '@babel/parser';
import { convertSvg } from './convert-svg.mjs';

const convert = (content) => convertSvg(`<svg viewBox="0 0 20 20">${content}</svg>`, 'sample.svg');

const children = node => node.children.filter(child => child.type === 'JSXElement');
const tag = node => node.openingElement.name.name;
const attribute = (node, name) => node.openingElement.attributes.find(attr => attr.name.name === name)?.value;

test('preserves native geometry, transforms and explicit opacity without adding a fill', () => {
  const { code } = convert('<g transform="translate(1 2)"><circle r="4" fill-opacity="0.88"/><path d="M1 2H4" fill="none" stroke="currentColor"/></g>');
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

test('drops the export shadow and canvas clip but keeps the path opacity', () => {
  const { code } = convert('<g clip-path="url(#canvas)"><g filter="url(#shadow)"><path d="M1 2H4" fill-opacity="0.88"/></g></g><defs><filter id="shadow"><feDropShadow/></filter><clipPath id="canvas"><rect width="20" height="20"/></clipPath></defs>');
  const path = parseExpression(code, { plugins: ['jsx'] });
  assert.equal(tag(path), 'path');
  assert.equal(attribute(path, 'd').value, 'M1 2H4');
  assert.equal(attribute(path, 'fillOpacity').value, '0.88');
});

test('does not discard a canvas clip in translated coordinates', () => {
  const defs = '<defs><clipPath id="canvas"><rect width="20" height="20"/></clipPath></defs>';
  const rect = '<rect x="-5" width="10" height="10"/>';
  assert.throws(() => convert(`<g transform="translate(5 0)" clip-path="url(#canvas)">${rect}</g>${defs}`), /Unsupported SVG reference/);
  assert.throws(() => convert(`<g transform="translate(5 0)"><g clip-path="url(#canvas)">${rect}</g></g>${defs}`), /Unsupported SVG reference/);
});

test('does not silently discard a smaller clip', () => {
  assert.throws(() => convert('<circle r="6" clip-path="url(#edge)"/><defs><clipPath id="edge"><rect width="8" height="8"/></clipPath></defs>'), /Unsupported SVG reference/);
});

test('preserves nested geometry without interpreting dimensions', () => {
  const { code } = convert('<g><ellipse rx="calc(50% - 1px)"/></g>');
  const [ellipse] = children(parseExpression(code, { plugins: ['jsx'] }));
  assert.equal(tag(ellipse), 'ellipse');
  assert.equal(attribute(ellipse, 'rx').value, 'calc(50% - 1px)');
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

test('keeps legacy column artwork opaque without changing new exports', () => {
  const svg = '<svg fill="none"><path d="M0 0H4V4Z" fill="black" fill-opacity="0.8"/></svg>';
  const legacy = parseExpression(convertSvg(svg, 'column-add.svg').code, { plugins: ['jsx'] });
  assert.equal(tag(legacy), 'path');
  assert.equal(attribute(legacy, 'fill'), undefined);
  assert.equal(attribute(legacy, 'fillOpacity'), undefined);
  const fresh = parseExpression(convertSvg(svg, 'new.svg').code, { plugins: ['jsx'] });
  assert.equal(attribute(fresh, 'fillOpacity').value, '0.8');
});

test('rejects empty icons and unsupported paint references', () => {
  for (const content of ['', '<g/>', '<defs><circle r="8"/></defs>']) {
    assert.throws(() => convert(content), /SVG geometry outside definitions/);
  }
  assert.throws(() => convert('<circle r="4" fill="url(#ink)"/>'), /Unsupported SVG reference/);
});
