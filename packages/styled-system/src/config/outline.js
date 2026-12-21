import system from '../core/system';
import positiveOrNegativeTransform from '../transforms/positiveOrNegative';
import resolveWidth from '../transforms/resolveWidth';

const group = 'outline';
const config = {
  outline: {
    property: 'outline',
    scale: 'outline',
    composite: true,
  },
  outlineColor: {
    property: 'outlineColor',
    scale: 'color',
  },
  outlineOffset: {
    property: 'outlineOffset',
    scale: 'space',
    transform: positiveOrNegativeTransform,
  },
  outlineWidth: {
    property: 'outlineWidth',
    scale: 'outlineWidth',
    transform: resolveWidth,
  },
  outlineStyle: true,
};

const outline = system(config, { group });

export default outline;
