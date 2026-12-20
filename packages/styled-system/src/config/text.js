import system from '../core/system';
import positiveOrNegativeTransform from '../transforms/positiveOrNegative';

const group = 'text';
const config = {
  textCombineUpright: true,
  textDecoration: true,
  textDecorationColor: {
    property: 'textDecorationColor',
    scale: 'color',
  },
  textDecorationLine: true,
  textDecorationStyle: true,
  textDecorationThickness: {
    property: 'textDecorationThickness',
    scale: 'size',
  },
  textOrientation: true,
  textShadow: {
    property: 'textShadow',
    scale: 'shadow',
  },
  textUnderlineOffset: {
    property: 'textUnderlineOffset',
    scale: 'space',
    transform: positiveOrNegativeTransform,
  },
  writingMode: true,
};

const textDecoration = system(config, { group });

export default textDecoration;
