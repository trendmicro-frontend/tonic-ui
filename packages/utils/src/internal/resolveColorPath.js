import parsePath from './parsePath';

// Only color token paths participate. Do not rewrite mode selectors or CSS/pseudo props.
export const resolveColorPath = (color, path, fullPath = false) => {
  if (!color || typeof path !== 'string' || (!path.includes('_') && !path.includes('actions'))) {
    return path;
  }
  const keys = parsePath(path);
  const start = fullPath ? 1 : 0;
  if (fullPath && keys[0] !== 'color' && keys[0] !== 'colors') {
    return path;
  }
  if (!fullPath && Object.prototype.hasOwnProperty.call(color, path)) {
    return path;
  }
  let current = color;
  let changed = false;
  for (let i = start; i < keys.length && current !== undefined && current !== null; i++) {
    const key = keys[i];
    if (!Object.prototype.hasOwnProperty.call(current, key)) {
      let next;
      if (i === start && key === 'actions') {
        next = 'action';
      } else if (key.startsWith('_') && key !== '_' && key !== '_light' && key !== '_dark') {
        next = key.slice(1);
      }
      if (!next || !Object.prototype.hasOwnProperty.call(current, next)) {
        return path;
      }
      keys[i] = next;
      changed = true;
    }
    current = current[keys[i]];
  }
  return changed ? keys : path;
};
