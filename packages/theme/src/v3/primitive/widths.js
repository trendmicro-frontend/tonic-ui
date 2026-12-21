import { size } from './sizes';

/** @param {Record<string, string>} sizes */
const createWidths = sizes => ({
  1: sizes['1q'],
  1.5: sizes['1.5q'],
  2: sizes['2q'],
  3: sizes['3q'],
  4: sizes['4q'],
  5: sizes['5q'],
  6: sizes['6q'],
  7: sizes['7q'],
  8: sizes['8q'],
  9: sizes['9q'],
  10: sizes['10q'],
});

export const borderWidth = { rem: createWidths(size.rem), px: createWidths(size.px) };
export const outlineWidth = { rem: createWidths(size.rem), px: createWidths(size.px) };
