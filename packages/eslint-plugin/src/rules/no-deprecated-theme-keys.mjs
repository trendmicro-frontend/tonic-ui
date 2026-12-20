import { deprecatedScales, legacyColors, semanticColors } from '../generated/rule-data.mjs';
import { getImportBinding, getTonicComponent, visitLiteralAttributes } from '../jsx-bindings.mjs';
import { visitPossibleValues } from '../style-expressions.mjs';

const colors = new Set();
const cssColors = new Set();
for (const path of semanticColors) {
  const parts = path.split('.');
  while (parts.length) {
    colors.add(parts.join('.'));
    cssColors.add(parts.join('-'));
    parts.pop();
  }
}
const legacy = new Set(legacyColors);
const scale = key => Object.hasOwn(deprecatedScales, key) ? deprecatedScales[key] : key;
const canonicalColor = (path, separator = '.') => {
  const parts = path.split(separator).map(key => /^_(?!dark$|light$)/.test(key) ? key.slice(1) : key);
  if (parts[0] === 'actions') {
    parts[0] = 'action';
  }
  if (parts[0] === 'border') {
    if (parts[1] === 'decorative') {
      parts.splice(1, 1);
    } else if (['primary', 'negative', 'promotion'].includes(parts[1]) &&
      (parts.length > 2 || parts[1] !== 'primary' || path.startsWith('border' + separator + '_primary'))) {
      parts.splice(1, 0, 'interactive');
    }
  }
  const result = parts.join(separator);
  return (separator === '.' ? colors : cssColors).has(result) ? result : path;
};
// Match the runtime path grammar without flattening a literal key such as ["brand.primary"].
const pathKeys = path => {
  if (!path.includes('[') && !path.includes(']')) {
    return path.split('.');
  }
  // Consume separators for empty keys so every match advances the cursor.
  const pattern = /[^.[\]]+|\[(-?\d+(?:\.\d*)?)\]|\["((?:[^"\\]|\\.)*)"\]|\['((?:[^'\\]|\\.)*)'\]|(?:\.|\[\])(?=\.|\[\]|$)/g;
  const parts = path.startsWith('.') ? [''] : [];
  for (const [match, index, double, single] of path.matchAll(pattern)) {
    const quoted = double ?? single;
    if (quoted !== undefined) {
      parts.push(quoted.replace(/\\(.)/g, '$1'));
    } else {
      parts.push(match === '.' || match === '[]' ? '' : index ?? match);
    }
  }
  return parts;
};
const isFullColorPath = path => /^colors?$/.test(pathKeys(path)[0]);
const nameOf = node => node.computed ? node.property.value : node.property.name;
const keyOf = node => node.key?.value ?? (!node.computed ? node.key?.name : undefined);
const isColor = key => /^(?:bg|color|fill|stroke|[a-z]\w*Color)$/.test(key);
const isRadius = key => /^border\w*Radius$/.test(key);

export const noDeprecatedThemeKeys = {
  meta: {
    type: 'suggestion',
    docs: { description: 'Identify deprecated theme keys and their replacements.' },
    schema: [],
    messages: {
      lookup: 'Avoid destructuring "{{old}}". Use {{lookup}} instead.',
      replace: 'Deprecated theme key "{{old}}". Use "{{next}}" instead.',
      circle: 'Deprecated "{{old}}". Use "50%" to preserve the shape or "circular" for a circle or pill.',
      legacy: 'Legacy color "{{old}}". Choose a semantic color for its use. There is no automatic shade conversion.',
    },
  },
  create(context) {
    const checked = new WeakSet();
    const report = (node, old, next) => {
      if (old !== next) {
        context.report({ node, messageId: 'replace', data: { old, next } });
      }
    };
    const check = (node, old, domain) => {
      checked.add(node);
      if (!old) {
        return;
      }
      const keys = pathKeys(old);
      const first = keys[0];
      const group = domain ?? scale(first);
      const parts = domain ? keys : keys.slice(1);
      const path = parts.join('.');
      if (group === 'radius' && path === 'circle') {
        context.report({ node, messageId: 'circle', data: { old } });
      } else if (group === 'color' && legacy.has(path)) {
        context.report({ node, messageId: 'legacy', data: { old } });
      }
      const value = group === 'color' && !parts.some(key => key.includes('.')) ? canonicalColor(path) : path;
      if (path !== value || (!domain && first !== group)) {
        const next = path === value
          ? old.replace(first, group)
          : domain ? value : [group, value].filter(Boolean).join('.');
        if (node.type === 'MemberExpression') {
          const source = context.sourceCode.getText(node);
          const root = source.slice(0, -old.length);
          if (source.endsWith(old)) {
            report(node, source, root + next);
          } else {
            report(node, old, next);
          }
        } else if (node.parent.type === 'CallExpression' && node.parent.arguments[0] === node) {
          const call = context.sourceCode.getText(node.parent);
          const start = node.range[0] - node.parent.range[0] + 1;
          const end = start + node.range[1] - node.range[0] - 2;
          const replacement = path === value ? call.slice(start, end).replace(first, group) : next;
          report(node, call, call.slice(0, start) + replacement + call.slice(end));
        } else {
          report(node, old, next);
        }
      }
    };
    const visit = (expression, domain) => visitPossibleValues(expression, node => {
      if (node.type === 'TemplateLiteral' && !node.expressions.length && domain) {
        check(node, node.quasis[0].value.cooked, domain === 'theme' ? undefined : domain);
      } else if (node.type === 'Literal' && typeof node.value === 'string' && domain) {
        check(node, node.value, domain === 'theme' ? undefined : domain);
      } else if (node.type === 'ArrayExpression') {
        node.elements.forEach(item => visit(item, domain));
      } else if (node.type === 'ObjectExpression') {
        for (const property of node.properties) {
          const key = keyOf(property);
          visit(property.argument ?? property.value, domain ?? (isColor(key) ? 'color' : isRadius(key) ? 'radius' : undefined));
        }
      }
    });
    const imported = (node, name) => {
      if (node?.type !== 'Identifier') {
        return false;
      }
      const binding = getImportBinding(context, node, node.name);
      return binding?.parent.source.value === '@tonic-ui/react' && binding.node.imported?.name === name;
    };
    const themeKind = node => {
      if (node?.type === 'CallExpression') {
        if (imported(node.callee, 'useTheme')) {
          return 'view';
        }
        if (imported(node.callee, 'createTheme')) {
          return 'raw';
        }
        if (node.callee.type === 'MemberExpression' && ['toColorMode', 'withColorMode'].includes(nameOf(node.callee))) {
          return 'view';
        }
      }
      if (node?.type !== 'Identifier') {
        return undefined;
      }
      if (imported(node, 'theme')) {
        return 'raw';
      }
      let scope = context.sourceCode.getScope(node);
      while (scope) {
        const variable = scope.set.get(node.name);
        if (variable) {
          const init = variable.defs.length === 1 && variable.defs[0].node.init;
          if (init?.type === 'CallExpression') {
            return themeKind(init);
          }
          break;
        }
        scope = scope.upper;
      }
      return node.name === 'theme' ? 'view' : undefined;
    };
    const themePath = node => {
      const keys = [];
      let root = node;
      while (root?.type === 'MemberExpression' && typeof nameOf(root) === 'string') {
        keys.unshift(nameOf(root));
        root = root.object;
      }
      if (keys.length && !Object.hasOwn(deprecatedScales, keys[0]) && keys[0] !== 'color' && keys[0] !== 'radius') {
        return undefined;
      }
      const kind = themeKind(root);
      return kind && { keys, root, kind };
    };
    const pattern = (node, prefix, receiver) => {
      for (const property of node.properties) {
        const key = keyOf(property);
        if (typeof key !== 'string') {
          continue;
        }
        const keys = [...prefix, key];
        const value = property.value.type === 'AssignmentPattern' ? property.value.left : property.value;
        if (value.type === 'ObjectPattern') {
          pattern(value, keys, receiver);
          continue;
        }
        const path = prefix.length && scale(keys[0]) === 'color' ? canonicalColor(keys.slice(1).join('.')) : undefined;
        if (receiver && colors.has(path)) {
          const lookup = `${receiver}.get('color.${path}')`;
          context.report({ node: property.key, messageId: 'lookup', data: { old: keys.join('.'), lookup } });
        } else {
          check(property.key, keys.join('.'));
        }
      }
    };
    const overrides = (node, prefix = '') => {
      let checkedMode = false;
      for (const property of node.properties ?? []) {
        const key = keyOf(property);
        if (typeof key !== 'string' || !key) {
          continue;
        }
        const path = prefix ? prefix + '.' + key : key;
        if (!prefix) {
          report(property.key, key, scale(key));
        }
        if (property.value.type === 'ObjectExpression' && (prefix || scale(key) === 'color' || scale(key) === 'shadow')) {
          overrides(property.value, prefix ? path : scale(key));
        } else if (prefix.startsWith('color')) {
          if (key !== '_dark' && key !== '_light') {
            check(property.key, path);
          } else if (!checkedMode) {
            check(property.key, prefix);
            checkedMode = true;
          }
        }
        if (typeof property.value.value === 'string') {
          for (const [, token] of property.value.value.matchAll(/\{([^{}]+)\}/g)) {
            check(property.value, token, prefix.startsWith('color') && !isFullColorPath(token) ? 'color' : undefined);
          }
        }
      }
    };
    const css = (node, text) => {
      if (!text?.includes('--tonic-')) {
        return;
      }
      for (const [old, key, suffix] of text.matchAll(/--tonic-(\w+)-([\w-]+)/g)) {
        const group = scale(key);
        const mode = suffix.match(/-(dark|light)$/)?.[0] ?? '';
        const path = suffix.slice(0, suffix.length - mode.length);
        const next = group === 'color' ? canonicalColor(path, '-') : path;
        report(node, old, '--tonic-' + group + '-' + next + mode);
      }
    };
    return {
      JSXOpeningElement(node) {
        if (!getTonicComponent(context, node)) {
          return;
        }
        visitLiteralAttributes(node, (key, value) => {
          if (key === 'sx' || key === '__sx' || isColor(key) || isRadius(key)) {
            visit(value, isColor(key) ? 'color' : isRadius(key) ? 'radius' : undefined);
          }
        });
      },
      CallExpression(node) {
        const { callee, arguments: args } = node;
        if (imported(callee, 'createTheme')) {
          args.forEach(arg => overrides(arg));
        } else if (callee.type === 'MemberExpression') {
          const receiver = callee.object;
          if (nameOf(callee) === 'get' && themeKind(receiver)) {
            visit(args[0], 'theme');
          } else if (nameOf(callee) === 'color' && receiver.type === 'MemberExpression' &&
            nameOf(receiver) === 'token' && themeKind(receiver.object)) {
            visit(args[0], 'color');
          }
        }
      },
      VariableDeclarator(node) {
        if (node.id.type === 'ObjectPattern') {
          const source = themePath(node.init);
          if (source) {
            pattern(node.id, source.keys, source.kind === 'view' && context.sourceCode.getText(source.root));
          }
        }
      },
      MemberExpression(node) {
        if (node.parent.type === 'VariableDeclarator' && node.parent.id.type === 'ObjectPattern') {
          return;
        }
        if (node.parent.type === 'MemberExpression' && node.parent.object === node && typeof nameOf(node.parent) === 'string') {
          return;
        }
        const keys = themePath(node)?.keys;
        if (keys?.length) {
          check(node, keys.join('.'));
        }
      },
      Literal(node) {
        if (typeof node.value === 'string') {
          css(node, node.value);
          // Also catch extracted constants for published semantic colors, not arbitrary private fields.
          if (!checked.has(node) && /(?:^|\.|\[['"]?)_/.test(node.value) && /[.[]/.test(node.value)) {
            const keys = pathKeys(node.value);
            const full = /^colors?$/.test(keys[0]);
            const path = (full ? keys.slice(1) : keys).join('.');
            if (canonicalColor(path) !== path) {
              check(node, node.value, full ? undefined : 'color');
            }
          }
        }
      },
      TemplateElement(node) {
        css(node, node.value.raw);
      },
    };
  },
};
