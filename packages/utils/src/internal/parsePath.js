/**
 * Converts a path string into an array of keys.
 * Supports:
 *  - Dot notation: foo.bar
 *  - Bracket notation: foo["bar.baz"]
 *  - Array indexes: foo[0]
 *  - Floating point numbers: arr[0.1], arr[-1.5]
 *  - Mixed usage: foo.bar[0]["baz.qux"]
 */
export default function parsePath(path) {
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
}

// Encode decimal keys before joining segments so [1.5] stays distinct from [1][5].
export const cssTokenKey = key => {
  const text = String(key);
  return /^-?\d+\.\d+[a-z]*$/i.test(text) ? text.replace('.', '\\.') : text;
};

// Match get(): a literal key takes precedence over path notation.
export const cssTokenPath = (scale, path) => {
  if (Array.isArray(path)) {
    return path.map(cssTokenKey).join('.');
  }
  if (typeof path !== 'string' || (!path.includes('.') && !path.includes('['))) {
    return cssTokenKey(path ?? '');
  }
  if (Object.prototype.hasOwnProperty.call(scale, path)) {
    return cssTokenKey(path);
  }
  return path.includes('[') ? parsePath(path).map(cssTokenKey).join('.') : path;
};
