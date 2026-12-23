import { basename } from 'node:path';
import { transform } from '@svgr/core';
import jsxPlugin from '@svgr/plugin-jsx';

const rootMetadata = new Set(['xmlns', 'xmlnsXlink', 'version', 'width', 'height', 'viewBox']);
const geometry = new Set(['path', 'circle', 'ellipse', 'rect', 'polygon', 'polyline', 'line']);

const hasArtwork = (node) => {
  const tag = node.openingElement?.name.name;
  return geometry.has(tag) || (['svg', 'g', 'a', 'switch'].includes(tag) && node.children.some(hasArtwork));
};

// Preserve the published opacity of legacy exports that predate SVGR.
const legacyOpaque = new Set([
  'column-add.svg', 'column-delete.svg', 'companion.svg', 'file-spark-o.svg',
  'lateral-movement.svg', 'spark.svg',
]);

// UI icons have no shadows. Discard only clips that duplicate the canvas.
const cleanChildren = (svg) => {
  const attr = (node, key) => {
    const value = node.openingElement.attributes.find(item => item.name.name === key)?.value;
    return value?.value ?? value?.expression?.value;
  };
  const clips = new Set();
  for (const child of svg.children) {
    if (child.openingElement?.name.name !== 'defs') {
      continue;
    }
    for (const clip of child.children) {
      if (clip.openingElement?.name.name !== 'clipPath' || clip.children.length !== 1) {
        continue;
      }
      const [rect] = clip.children;
      if (rect.openingElement?.name.name === 'rect' && clip.openingElement.attributes.length === 1 &&
        rect.openingElement.attributes.every(item => ['width', 'height', 'fill'].includes(item.name.name)) &&
        attr(svg, 'viewBox') === `0 0 ${attr(rect, 'width')} ${attr(rect, 'height')}`) {
        clips.add(`url(#${attr(clip, 'id')})`);
      }
    }
  }
  const clean = (node, topLevel) => {
    const tag = node.openingElement?.name.name;
    if (['title', 'desc', 'defs'].includes(tag)) {
      return [];
    }
    if (!tag) {
      return [node];
    }
    const count = node.openingElement.attributes.length;
    const canvasWrapper = topLevel && tag === 'g' && count === 1 && !attr(svg, 'transform') && clips.has(attr(node, 'clipPath'));
    node.openingElement.attributes = node.openingElement.attributes.filter(item =>
      item.name.name !== 'filter' && !canvasWrapper);
    node.children = node.children.flatMap(child => clean(child, false));
    return tag === 'g' && count > 0 && !node.openingElement.attributes.length ? node.children : [node];
  };
  return svg.children.flatMap(child => clean(child, true));
};

// Keep the package's SVG root, accessibility attributes and metadata.
const template = ({ jsx }, { tpl }) => {
  const children = cleanChildren(jsx);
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
        if (key === 'id' || (legacy && (key === 'fillOpacity' || key === 'opacity') && path.parent.name.name === 'path')) {
          path.remove();
          return;
        }
        if (['href', 'xlinkHref'].includes(key) || /url\s*\(/i.test(value)) {
          throw new Error(`Unsupported SVG reference: ${value}`);
        }
        if ((key === 'fill' || key === 'stroke') && !/^(none|currentColor|inherit|transparent)$/i.test(value.trim())) {
          // Keep an explicit paint under a group such as <g fill="none">.
          const inheritedFill = key === 'fill' && path.findParent(parent => parent.isJSXElement() &&
            parent.node.openingElement !== path.parent &&
            parent.node.openingElement.attributes.some(attr => attr.name.name === 'fill'));
          if (key === 'stroke' || inheritedFill) {
            node.value = t.stringLiteral('currentColor');
          } else {
            path.remove();
          }
        }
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
  return { ...metadata, code };
};
