import system from '../core/system';
import positiveOrNegativeTransform from '../transforms/positiveOrNegative';

const group = 'scroll';
const config = {
  scrollBehavior: true,
  scrollMargin: {
    property: 'scrollMargin',
    scale: 'space',
    transform: positiveOrNegativeTransform, // multi-value
  },
  scrollMarginBlock: {
    property: 'scrollMarginBlock',
    scale: 'space',
    transform: positiveOrNegativeTransform, // multi-value
  },
  scrollMarginBlockEnd: {
    property: 'scrollMarginBlockEnd',
    scale: 'space',
    transform: positiveOrNegativeTransform,
  },
  scrollMarginBlockStart: {
    property: 'scrollMarginBlockStart',
    scale: 'space',
    transform: positiveOrNegativeTransform,
  },
  scrollMarginInline: {
    property: 'scrollMarginInline',
    scale: 'space',
    transform: positiveOrNegativeTransform, // multi-value
  },
  scrollMarginInlineEnd: {
    property: 'scrollMarginInlineEnd',
    scale: 'space',
    transform: positiveOrNegativeTransform,
  },
  scrollMarginInlineStart: {
    property: 'scrollMarginInlineStart',
    scale: 'space',
    transform: positiveOrNegativeTransform,
  },
  scrollMarginTop: {
    property: 'scrollMarginTop',
    scale: 'space',
    transform: positiveOrNegativeTransform,
  },
  scrollMarginRight: {
    property: 'scrollMarginRight',
    scale: 'space',
    transform: positiveOrNegativeTransform,
  },
  scrollMarginBottom: {
    property: 'scrollMarginBottom',
    scale: 'space',
    transform: positiveOrNegativeTransform,
  },
  scrollMarginLeft: {
    property: 'scrollMarginLeft',
    scale: 'space',
    transform: positiveOrNegativeTransform,
  },
  scrollPadding: {
    property: 'scrollPadding',
    scale: 'space',
  },
  scrollPaddingBlock: {
    property: 'scrollPaddingBlock',
    scale: 'space',
  },
  scrollPaddingBlockStart: {
    property: 'scrollPaddingBlockStart',
    scale: 'space',
  },
  scrollPaddingBlockEnd: {
    property: 'scrollPaddingBlockEnd',
    scale: 'space',
  },
  scrollPaddingInline: {
    property: 'scrollPaddingInline',
    scale: 'space',
  },
  scrollPaddingInlineStart: {
    property: 'scrollPaddingInlineStart',
    scale: 'space',
  },
  scrollPaddingInlineEnd: {
    property: 'scrollPaddingInlineEnd',
    scale: 'space',
  },
  scrollPaddingTop: {
    property: 'scrollPaddingTop',
    scale: 'space',
  },
  scrollPaddingRight: {
    property: 'scrollPaddingRight',
    scale: 'space',
  },
  scrollPaddingBottom: {
    property: 'scrollPaddingBottom',
    scale: 'space',
  },
  scrollPaddingLeft: {
    property: 'scrollPaddingLeft',
    scale: 'space',
  },
  scrollSnapAlign: true,
  scrollSnapStop: true,
  scrollSnapType: true,
};

config.scrollMarginX = {
  properties: ['scrollMarginLeft', 'scrollMarginRight'],
  scale: 'space',
  transform: positiveOrNegativeTransform,
};
config.scrollMarginY = {
  properties: ['scrollMarginTop', 'scrollMarginBottom'],
  scale: 'space',
  transform: positiveOrNegativeTransform,
};
config.scrollPaddingX = {
  properties: ['scrollPaddingLeft', 'scrollPaddingRight'],
  scale: 'space',
};
config.scrollPaddingY = {
  properties: ['scrollPaddingTop', 'scrollPaddingBottom'],
  scale: 'space',
};

const scroll = system(config, { group });

export default scroll;
