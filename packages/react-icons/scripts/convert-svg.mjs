import { basename } from 'node:path';
import { transform } from '@svgr/core';
import jsxPlugin from '@svgr/plugin-jsx';

const rootMetadata = new Set(['xmlns', 'xmlnsXlink', 'version', 'width', 'height', 'viewBox']);
const geometry = new Set(['path', 'circle', 'ellipse', 'rect', 'polygon', 'polyline', 'line', 'use']);

const hasArtwork = (node) => {
  const tag = node.openingElement?.name.name;
  return geometry.has(tag) || (['svg', 'g', 'a', 'switch'].includes(tag) && node.children.some(hasArtwork));
};

// Preserve the published opacity of legacy exports that predate SVGR.
const legacyOpaque = new Set([
  'column-add.svg', 'column-delete.svg', 'companion.svg', 'file-spark-o.svg',
  'lateral-movement.svg', 'spark.svg',
]);

// Keep the package's SVG root, accessibility attributes and metadata.
const template = ({ jsx }, { tpl }) => {
  const children = jsx.children.filter(child => !['title', 'desc'].includes(child.openingElement?.name.name));
  if (!children.some(hasArtwork)) {
    throw new Error('Expected SVG geometry outside definitions');
  }
  const props = jsx.openingElement.attributes.filter(attr => {
    if (rootMetadata.has(attr.name.name)) {
      return false;
    }
    // A root fill has no effect when every child sets its own fill.
    return attr.name.name !== 'fill' || !children.every(child => child.openingElement?.attributes.some(item => item.name.name === 'fill'));
  });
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
  const legacy = legacyOpaque.has(basename(filePath));
  const ids = new Set();
  const references = new Set();
  const attributes = ({ types: t }) => ({
    visitor: {
      JSXOpeningElement({ node }) {
        if (['script', 'foreignObject', 'style'].includes(node.name.name)) {
          throw new Error(`Unsupported SVG element: ${node.name.name}`);
        }
      },
      JSXAttribute(path) {
        const { node } = path;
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
        if (legacy && (key === 'fillOpacity' || key === 'opacity') && path.parent.name.name === 'path') {
          path.remove();
          return;
        }
        if ((key === 'fill' || key === 'stroke') && !url && !/^(none|currentColor|inherit|transparent)$/i.test(value.trim())) {
          // Keep an explicit paint under a group such as <g fill="none">.
          const inheritedFill = key === 'fill' && path.findParent(parent => parent.isJSXElement() &&
            parent.node.openingElement !== path.parent &&
            parent.node.openingElement.attributes.some(attr => attr.name.name === 'fill'));
          if (key === 'stroke' || inheritedFill) {
            node.value = t.stringLiteral('currentColor');
          } else {
            path.remove();
          }
          return;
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
