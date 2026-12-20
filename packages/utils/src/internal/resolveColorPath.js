import parsePath from './parsePath';

const warned = new Set();

// Only color token paths participate. Do not rewrite mode selectors or CSS/pseudo props.
export const resolveColorPath = (color, path, fullPath = false) => {
  if (!color || typeof path !== 'string' || (!path.includes('_') && !path.includes('actions') && !path.includes('border'))) {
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
    const exact = Object.prototype.hasOwnProperty.call(current, key);
    if (i === start + 1 && keys[start] === 'border') {
      if (!exact && key === 'decorative' && i + 1 < keys.length) {
        keys.splice(i, 1);
        i--;
        changed = true;
        continue;
      }
      const family = key.startsWith('_') ? key.slice(1) : key;
      const state = keys[i + 1];
      const states = ['primary', 'negative', 'promotion'].includes(family) ? current.interactive?.[family] : undefined;
      // Keep direct colors and custom paths ahead of the former state spelling.
      if (states && (!exact || (key === 'primary' && state && !Object.prototype.hasOwnProperty.call(current[key] ?? {}, state))) &&
        (!state || Object.prototype.hasOwnProperty.call(states, state))) {
        keys.splice(i, 1, 'interactive', family);
        current = current.interactive;
        changed = true;
        continue;
      }
    }
    if (!exact) {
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
  if (process.env.NODE_ENV === 'development' && changed && current !== undefined) {
    const original = parsePath(path).slice(start).join('.');
    if (!warned.has(original)) {
      warned.add(original);
      const replacement = keys.slice(start).join('.');
      console.warn(`[Tonic UI] The color token "${original}" is deprecated. Use "${replacement}" instead.`);
    }
  }
  return changed ? keys : path;
};
