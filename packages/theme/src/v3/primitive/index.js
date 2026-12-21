import { border } from './borders';
import { borderWidth } from './borderWidths';
import { breakpoints } from './breakpoints';
import { color } from './colors';
import { fontFamily } from './fonts';
import { fontSize } from './fontSizes';
import { fontWeight } from './fontWeights';
import { lineHeight } from './lineHeights';
import { outline } from './outlines';
import { outlineWidth } from './outlineWidths';
import { radius } from './radii';
import { size } from './sizes';
import { space } from './space';
import { zIndex } from './zIndices';

/** @param {'px'|'rem'} unit */
export const createPrimitiveTokens = (unit) => {
  return {
    border: border[unit],
    borderWidth: borderWidth[unit],
    breakpoints,
    color,
    fontFamily,
    fontSize: fontSize[unit],
    fontWeight,
    lineHeight: lineHeight[unit],
    outline: outline[unit],
    outlineWidth: outlineWidth[unit],
    radius: radius[unit],
    size: size[unit],
    space: space[unit],
    zIndex,
  };
};

// Re-export all primitives
export { border } from './borders';
export { borderWidth } from './borderWidths';
export { breakpoints } from './breakpoints';
export { color } from './colors';
export { fontFamily } from './fonts';
export { fontSize } from './fontSizes';
export { fontWeight } from './fontWeights';
export { lineHeight } from './lineHeights';
export { outline } from './outlines';
export { outlineWidth } from './outlineWidths';
export { radius } from './radii';
export { size } from './sizes';
export { space } from './space';
export { zIndex } from './zIndices';
