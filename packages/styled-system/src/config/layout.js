import system from '../core/system';

const group = 'layout';
const config = {
  width: {
    property: 'width',
    scale: 'size',
  },
  height: {
    property: 'height',
    scale: 'size',
  },
  minWidth: {
    property: 'minWidth',
    scale: 'size',
  },
  minHeight: {
    property: 'minHeight',
    scale: 'size',
  },
  maxWidth: {
    property: 'maxWidth',
    scale: 'size',
  },
  maxHeight: {
    property: 'maxHeight',
    scale: 'size',
  },
  blockSize: {
    property: 'blockSize',
    scale: 'size',
  },
  inlineSize: {
    property: 'inlineSize',
    scale: 'size',
  },
  minBlockSize: {
    property: 'minBlockSize',
    scale: 'size',
  },
  minInlineSize: {
    property: 'minInlineSize',
    scale: 'size',
  },
  maxBlockSize: {
    property: 'maxBlockSize',
    scale: 'size',
  },
  maxInlineSize: {
    property: 'maxInlineSize',
    scale: 'size',
  },
  overflow: true,
  overflowX: true,
  overflowY: true,
  display: true,
  verticalAlign: true,
  aspectRatio: true,
  boxSizing: true,
  float: true,
  objectFit: true,
  objectPosition: true,
  visibility: true,
};

config.w = {
  ...config.width,
  alias: 'width',
};
config.h = {
  ...config.height,
  alias: 'height',
};

const layout = system(config, { group });

export default layout;
