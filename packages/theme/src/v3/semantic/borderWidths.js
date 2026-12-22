import { borderWidth as widths } from '../primitive/borderWidths';
import { createWidths } from './createWidths';

export const borderWidth = { rem: createWidths(widths.rem), px: createWidths(widths.px) };
