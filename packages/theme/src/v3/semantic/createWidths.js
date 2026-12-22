/** @param {typeof import('../primitive/borderWidths').borderWidth.rem} widths */
export const createWidths = widths => ({
  thinnest: widths[1],
  thinner: widths[1.5],
  thin: widths[2],
  thick: widths[3],
  thicker: widths[4],
  thickest: widths[5],
});
