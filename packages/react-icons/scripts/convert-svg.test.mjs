import assert from 'node:assert/strict';
import { test } from 'node:test';
import { convertSvg } from './convert-svg.mjs';

const convert = (content) => convertSvg(`<svg viewBox="0 0 20 20">${content}</svg>`, 'sample.svg');

test('preserves native geometry, transforms and explicit opacity without adding a fill', () => {
  const { code, scoped } = convert('<g transform="translate(1 2)"><circle r="4" fill-opacity="0.88"/><path d="M1 2H4" fill="none" stroke="currentColor"/></g>');
  assert.equal(scoped, false);
  assert.equal(code, '<g transform="translate(1 2)"><circle r="4" fillOpacity="0.88" /><path d="M1 2H4" fill="none" stroke="currentColor" /></g>');
});

test('keeps clip geometry in the definition and scopes both ends of the reference', () => {
  const { code, scoped } = convert('<defs><clipPath id="edge"><rect width="8" height="8"/></clipPath></defs><circle r="6" clip-path="url(#edge)"/>');
  assert.equal(scoped, true);
  assert.ok(code.includes('<clipPath id={`${id}-edge`}><rect '));
  assert.ok(code.includes('clipPath={`url(#${id}-edge)`}'));
});

test('scopes spaced local URLs and rejects unsupported paint fallbacks', () => {
  const { code } = convert('<defs><clipPath id="edge"><circle r="4"/></clipPath></defs><rect width="8" height="8" clip-path="url( #edge )"/>');
  assert.ok(code.includes('clipPath={`url(#${id}-edge)`}'));
  assert.throws(() => convert('<circle r="4" fill="url(#missing) red"/>'), /Unsupported SVG URL/);
  assert.throws(() => convert('<circle r="4" filter="url( #missing )"/>'), /missing SVG id/);
});

test('rejects empty artwork, fixed colors and broken local references', () => {
  assert.throws(() => convert('<defs><circle r="8"/></defs>'), /visible SVG geometry/);
  assert.throws(() => convert('<g><path d=""/></g>'), /visible SVG geometry/);
  assert.throws(() => convert('<circle r="4" fill="red"/>'), /fixed fill/);
  assert.throws(() => convert('<circle r="4" filter="url(#missing)"/>'), /missing SVG id/);
  assert.throws(() => convert('<circle id="a" r="1"/><circle id="a" r="2"/>'), /Duplicate SVG id/);
});
