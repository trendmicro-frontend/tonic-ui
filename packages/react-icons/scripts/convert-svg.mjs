import { transform } from '@svgr/core';
import jsxPlugin from '@svgr/plugin-jsx';

const rootMetadata = new Set(['xmlns', 'xmlnsXlink', 'version', 'width', 'height', 'viewBox']);
const hasArtwork = (node) => {
  const tag = node.openingElement?.name.name;
  if (['svg', 'g', 'a', 'switch'].includes(tag)) {
    return node.children.some(hasArtwork);
  }
  const value = (key) => {
    const attr = node.openingElement?.attributes.find(item => item.name.name === key)?.value;
    return String(attr?.value ?? attr?.expression?.value ?? '').trim();
  };
  const positive = key => parseFloat(value(key)) > 0;
  switch (tag) {
    case 'path': return Boolean(value('d'));
    case 'circle': return positive('r');
    case 'ellipse': {
      // SVG 2 resolves an omitted or auto radius to the other radius.
      const rx = value('rx') || 'auto';
      const ry = value('ry') || 'auto';
      return parseFloat(rx === 'auto' ? ry : rx) > 0 && parseFloat(ry === 'auto' ? rx : ry) > 0;
    }
    case 'rect': return positive('width') && positive('height');
    case 'line': return (value('x1') || '0') !== (value('x2') || '0') || (value('y1') || '0') !== (value('y2') || '0');
    case 'polygon':
    case 'polyline': {
      const points = value('points').split(/[\s,]+/);
      return points.length >= (tag === 'polygon' ? 6 : 4) && points.length % 2 === 0 && points.every(part => part && Number.isFinite(Number(part)));
    }
    case 'use': return Boolean(value('href') || value('xlinkHref'));
    default: return false;
  }
};

// Keep the package's SVG root, accessibility attributes and metadata.
const template = ({ jsx }, { tpl }) => {
  const children = jsx.children.filter(child => !['title', 'desc'].includes(child.openingElement?.name.name));
  if (!children.some(hasArtwork)) {
    throw new Error('Expected visible SVG geometry outside definitions');
  }
  const props = jsx.openingElement.attributes.filter(attr => !rootMetadata.has(attr.name.name));
  if (props.length) {
    const group = tpl`<g></g>;`;
    group.expression.openingElement.attributes = props;
    group.expression.children = children;
    return group;
  }
  if (children.length === 1) {
    return tpl`${children[0]};`;
  }
  const fragment = tpl`<></>;`;
  fragment.expression.children = children;
  return fragment;
};

export const convertSvg = (source, filePath) => {
  const ids = new Set();
  const references = new Set();
  const attributes = ({ types: t }) => ({
    visitor: {
      JSXOpeningElement({ node }) {
        if (['script', 'foreignObject', 'style'].includes(node.name.name)) {
          throw new Error(`Unsupported SVG element: ${node.name.name}`);
        }
      },
      JSXAttribute({ node }) {
        const key = node.name.name;
        if (/^on/i.test(key) || key === 'style') {
          throw new Error(`Use SVG presentation attributes instead of ${key}`);
        }
        if (t.isNumericLiteral(node.value?.expression)) {
          node.value = t.stringLiteral(String(node.value.expression.value));
        }
        const value = node.value?.value;
        if (typeof value !== 'string') {
          return;
        }
        const url = value.match(/^\s*url\(\s*#([\w.:-]+)\s*\)\s*$/i);
        if (!url && /url\s*\(/i.test(value)) {
          throw new Error(`Unsupported SVG URL: ${value}`);
        }
        if (['fill', 'stroke'].includes(key) && !['none', 'currentColor'].includes(value) && !url) {
          throw new Error(`Remove fixed ${key}="${value}" from the source SVG`);
        }
        // Use the same local identifier for validation and per-instance rewriting.
        const link = ['href', 'xlinkHref'].includes(key);
        if (key !== 'id' && !url && !link) {
          return;
        }
        const identifier = url ? url[1] : value.replace(/^#/, '');
        if (!/^[\w.:-]+$/.test(identifier) || (link && !value.startsWith('#')) || (key === 'id' && identifier !== value)) {
          throw new Error(`Invalid SVG identifier: ${value}`);
        }
        if (key === 'id') {
          if (ids.has(identifier)) {
            throw new Error(`Duplicate SVG id: ${identifier}`);
          }
          ids.add(identifier);
        } else {
          references.add(identifier);
        }
        const prefix = url ? 'url(#' : (link ? '#' : '');
        const suffix = '-' + identifier + (url ? ')' : '');
        node.value = t.jsxExpressionContainer(t.templateLiteral(
          [t.templateElement({ raw: prefix }), t.templateElement({ raw: suffix }, true)],
          [t.identifier('id')],
        ));
      },
    },
  });
  const metadata = {};
  const code = transform.sync(source, {
    plugins: [jsxPlugin],
    runtimeConfig: false,
    expandProps: false,
    template(variables, context) {
      const { jsx } = variables;
      metadata.viewBox = jsx.openingElement.attributes.find(attr => attr.name.name === 'viewBox')?.value.value ?? '0 0 16 16';
      const desc = jsx.children.find(child => child.openingElement?.name.name === 'desc');
      metadata.description = desc?.children[0]?.expression?.value?.trim() ?? '';
      return template(variables, context);
    },
    jsx: { babelConfig: { plugins: [attributes] } },
  }, { filePath }).replace(/;$/, '');
  for (const ref of references) {
    if (!ids.has(ref)) {
      throw new Error(`${filePath}: missing SVG id: ${ref}`);
    }
  }
  return { ...metadata, code, scoped: ids.size > 0 };
};
