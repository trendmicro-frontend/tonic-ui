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
  const pattern = /[^.[\]'"]+|\[(-?\d+(?:\.\d*)?)\]|\["([^"]*)"\]|\['([^']*)'\]/g;
  const parts = [];
  let match;

  while ((match = pattern.exec(path))) {
    // match[1] is a numeric index
    // match[2] is a double-quoted string key
    // match[3] is a single-quoted string key
    parts.push(match[1] ?? match[2] ?? match[3] ?? match[0]);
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
