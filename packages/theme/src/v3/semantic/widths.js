import { borderWidth as border, outlineWidth as outline } from '../primitive/widths';

/** @param {typeof border.rem} widths */
const createWidths = widths => ({
  thinnest: widths[1],
  thinner: widths[1.5],
  thin: widths[2],
  thick: widths[3],
  thicker: widths[4],
  thickest: widths[5],
});

export const borderWidth = { rem: createWidths(border.rem), px: createWidths(border.px) };
export const outlineWidth = { rem: createWidths(outline.rem), px: createWidths(outline.px) };
