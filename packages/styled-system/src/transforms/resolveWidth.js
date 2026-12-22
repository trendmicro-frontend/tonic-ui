import { get } from '@tonic-ui/utils';
import { isCSSLength } from '@tonic-ui/utils/internal';
import getter from './getter';

const resolveWidth = (scale, value, options) => {
  // Only q lengths double as token keys. Other CSS lengths bypass both scales.
  if (value === 0 || value === '0' || (isCSSLength(value) && !/q\s*$/i.test(value))) {
    return value;
  }

  let token = get(scale, value);
  if (token === undefined) {
    if (value === 'none') {
      return undefined;
    }
    scale = options.props.theme?.size;
    token = get(scale, value);
    if (token === undefined) {
      return value;
    }
    // The CSS variable belongs to the scale that supplied the value.
    options = { ...options, context: { ...options.context, scale: 'size' } };
  }

  // A numeric custom property has no length unit. Resolve mode-specific numbers first.
  const width = token && typeof token === 'object'
    ? getter(scale, value, { props: { __colorMode: options.props.__colorMode } })
    : token;
  return Number.isFinite(width) ? `${width}px` : getter(scale, value, options);
};

export default resolveWidth;
