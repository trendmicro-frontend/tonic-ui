import { get, isNullish, isPlainObject } from '@tonic-ui/utils';

const borderFields = ['Style', 'Width', 'Color'];
const outlineFields = [...borderFields, 'Offset'];

// Resolve only the supported longhands, through their normal scale and transform.
export const compositeStyle = (fallback, config) => {
  const { group, properties } = fallback;
  const fields = group === 'outline' ? outlineFields : borderFields;
  const resolve = (scale, value, props, current) => {
    const token = get(scale, value);
    if (!isPlainObject(token)) {
      return fallback(scale, value, props);
    }
    let result;
    for (const field of fields) {
      const raw = token[group + field];
      if (isNullish(raw)) {
        continue;
      }
      for (const property of properties) {
        // Only defaults for this rule: never overwrite an earlier explicit longhand.
        result ??= {};
        if (current?.[property + field] !== undefined) {
          continue;
        }
        const style = config[property + field];
        const fieldScale = get(props.theme, style.scale, style.defaultScale);
        Object.assign(result, style(fieldScale, raw, props));
      }
    }
    return result ?? fallback(scale, value, props);
  };
  return Object.assign(resolve, fallback);
};
