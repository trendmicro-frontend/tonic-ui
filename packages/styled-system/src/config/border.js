import { isCSSLength } from '@tonic-ui/utils/internal';
import system from '../core/system';
import getter from '../transforms/getter';
import positiveOrNegativeTransform from '../transforms/positiveOrNegative';

const resolveBorderWidth = (scale, value, options) => {
  // A q suffix identifies a size token here, but a resolved length can use CSS quarter-millimeters.
  if (isCSSLength(value) && !/q\s*$/i.test(value)) {
    return value;
  }
  // A numeric custom property has no length unit. Match theme.token for legacy size tokens.
  const token = scale?.[value];
  const width = token && typeof token === 'object'
    ? getter(scale, value, { props: { __colorMode: options?.props?.__colorMode } })
    : token;
  if (Number.isFinite(width)) {
    return `${width}px`;
  }
  return getter(scale, value, options);
};

const _border = {
  /**
   * The border shorthand CSS property sets an element's border.
   * It sets the values of border-width, border-style, and border-color.
   */
  border: {
    property: 'border',
    scale: 'border',
    composite: true,
  },
  borderColor: {
    property: 'borderColor',
    scale: 'color',
  },
  borderStyle: true,
  borderWidth: {
    property: 'borderWidth',
    scale: 'size',
    transform: resolveBorderWidth,
  },
};

const _borderTop = {
  /**
   * The border-top shorthand CSS property sets all the properties of an element's top border.
   * It sets the values of border-top-width, border-top-style and border-top-color.
   */
  borderTop: {
    property: 'borderTop',
    scale: 'border',
    composite: true,
  },
  borderTopColor: {
    property: 'borderTopColor',
    scale: 'color',
  },
  borderTopStyle: true,
  borderTopWidth: {
    property: 'borderTopWidth',
    scale: 'size',
    transform: resolveBorderWidth,
  },
};

const _borderRight = {
  /**
   * The border-right shorthand CSS property sets all the properties of an element's right border.
   * It sets the values of border-right-width, border-right-style and border-right-color.
   */
  borderRight: {
    property: 'borderRight',
    scale: 'border',
    composite: true,
  },
  borderRightColor: {
    property: 'borderRightColor',
    scale: 'color',
  },
  borderRightStyle: true,
  borderRightWidth: {
    property: 'borderRightWidth',
    scale: 'size',
    transform: resolveBorderWidth,
  },
};

const _borderBottom = {
  /**
   * The border-bottom shorthand CSS property sets an element's bottom border.
   * It sets the values of border-bottom-width, border-bottom-style and border-bottom-color.
   */
  borderBottom: {
    property: 'borderBottom',
    scale: 'border',
    composite: true,
  },
  borderBottomColor: {
    property: 'borderBottomColor',
    scale: 'color',
  },
  borderBottomStyle: true,
  borderBottomWidth: {
    property: 'borderBottomWidth',
    scale: 'size',
    transform: resolveBorderWidth,
  },
};

const _borderLeft = {
  /**
   * The border-left shorthand CSS property sets all the properties of an element's left border.
   * It sets the values of border-left-width, border-left-style and border-left-color.
   */
  borderLeft: {
    property: 'borderLeft',
    scale: 'border',
    composite: true,
  },
  borderLeftColor: {
    property: 'borderLeftColor',
    scale: 'color',
  },
  borderLeftStyle: true,
  borderLeftWidth: {
    property: 'borderLeftWidth',
    scale: 'size',
    transform: resolveBorderWidth,
  },
};

const _borderRadius = {
  /**
   * The border-radius shorthand CSS property sets the rounding of an element's corners.
   * It sets the values of border-top-left-radius, border-top-right-radius, border-bottom-right-radius, and border-bottom-left-radius.
   */
  borderRadius: {
    property: 'borderRadius',
    scale: 'radius',
  },
  borderTopLeftRadius: {
    property: 'borderTopLeftRadius',
    scale: 'radius',
  },
  borderTopRightRadius: {
    property: 'borderTopRightRadius',
    scale: 'radius',
  },
  borderBottomLeftRadius: {
    property: 'borderBottomLeftRadius',
    scale: 'radius',
  },
  borderBottomRightRadius: {
    property: 'borderBottomRightRadius',
    scale: 'radius',
  },
  borderEndEndRadius: {
    property: 'borderEndEndRadius',
    scale: 'radius',
  },
  borderEndStartRadius: {
    property: 'borderEndStartRadius',
    scale: 'radius',
  },
  borderStartEndRadius: {
    property: 'borderStartEndRadius',
    scale: 'radius',
  },
  borderStartStartRadius: {
    property: 'borderStartStartRadius',
    scale: 'radius',
  },
};

const _borderBlock = {
  /**
   * The border-block CSS property is a shorthand property for setting the individual logical block border property values in a single place in the style sheet.
   */
  borderBlock: {
    property: 'borderBlock',
    scale: 'border',
    composite: true,
  },
  borderBlockColor: {
    property: 'borderBlockColor',
    scale: 'color',
  },
  borderBlockStyle: true,
  borderBlockWidth: {
    property: 'borderBlockWidth',
    scale: 'size',
    transform: resolveBorderWidth,
  },
  borderBlockEnd: {
    property: 'borderBlockEnd',
    scale: 'border',
    composite: true,
  },
  borderBlockEndColor: {
    property: 'borderBlockEndColor',
    scale: 'color',
  },
  borderBlockEndStyle: true,
  borderBlockEndWidth: {
    property: 'borderBlockEndWidth',
    scale: 'size',
    transform: resolveBorderWidth,
  },
  borderBlockStart: {
    property: 'borderBlockStart',
    scale: 'border',
    composite: true,
  },
  borderBlockStartColor: {
    property: 'borderBlockStartColor',
    scale: 'color',
  },
  borderBlockStartStyle: true,
  borderBlockStartWidth: {
    property: 'borderBlockStartWidth',
    scale: 'size',
    transform: resolveBorderWidth,
  },
};

const _borderImage = {
  /**
   * The border-image shorthand CSS property draws an image around a given element. It replaces the element's regular border.
   */
  borderImage: true,
  borderImageOutset: {
    property: 'borderImageOutset',
    scale: 'space',
    transform: positiveOrNegativeTransform, // multi-value
  },
  borderImageRepeat: true,
  borderImageSlice: {
    property: 'borderImageSlice',
    scale: 'space',
    transform: positiveOrNegativeTransform, // multi-value
  },
  borderImageSource: true,
  borderImageWidth: {
    property: 'borderImageWidth',
    scale: 'size',
  },
};

const _borderInline = {
  /**
   * The border-inline CSS property is a shorthand property for setting the individual logical inline border property values in a single place in the style sheet.
   */
  borderInline: {
    property: 'borderInline',
    scale: 'border',
    composite: true,
  },
  borderInlineColor: {
    property: 'borderInlineColor',
    scale: 'color',
  },
  borderInlineStyle: true,
  borderInlineWidth: {
    property: 'borderInlineWidth',
    scale: 'size',
    transform: resolveBorderWidth,
  },
  borderInlineEnd: {
    property: 'borderInlineEnd',
    scale: 'border',
    composite: true,
  },
  borderInlineEndColor: {
    property: 'borderInlineEndColor',
    scale: 'color',
  },
  borderInlineEndStyle: true,
  borderInlineEndWidth: {
    property: 'borderInlineEndWidth',
    scale: 'size',
    transform: resolveBorderWidth,
  },
  borderInlineStart: {
    property: 'borderInlineStart',
    scale: 'border',
    composite: true,
  },
  borderInlineStartColor: {
    property: 'borderInlineStartColor',
    scale: 'color',
  },
  borderInlineStartStyle: true,
  borderInlineStartWidth: {
    property: 'borderInlineStartWidth',
    scale: 'size',
    transform: resolveBorderWidth,
  },
};

const group = 'border';
const config = {
  ..._border,
  ..._borderTop,
  ..._borderRight,
  ..._borderBottom,
  ..._borderLeft,
  ..._borderRadius,
  ..._borderBlock,
  ..._borderImage,
  ..._borderInline,

  borderCollapse: true,
  borderSpacing: {
    property: 'borderSpacing',
    scale: 'size',
  },

  borderX: {
    properties: ['borderLeft', 'borderRight'],
    scale: 'border',
    composite: true,
  },
  borderY: {
    properties: ['borderTop', 'borderBottom'],
    scale: 'border',
    composite: true,
  },
};

const border = system(config, { group });

export default border;
