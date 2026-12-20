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

// Match get(): a literal key takes precedence over bracket notation.
export const cssTokenPath = (scale, path) => {
  if (Array.isArray(path)) {
    return path.join('.');
  }
  if (typeof path === 'string' && path.includes('[') && !Object.prototype.hasOwnProperty.call(scale, path)) {
    return parsePath(path).join('.');
  }
  return String(path ?? '');
};
