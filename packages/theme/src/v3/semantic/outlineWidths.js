import { outlineWidth as widths } from '../primitive/outlineWidths';
import { createWidths } from './createWidths';

export const outlineWidth = { rem: createWidths(widths.rem), px: createWidths(widths.px) };
