import { createBreakpoints } from '@tonic-ui/utils/internal';
import outline from '../outline';

const defaultTheme = {
  breakpoints: createBreakpoints({ values: { sm: 40, md: 52, lg: 64 }, unit: 'em' }),
  size: [0, 4, 8, 16, 32, 64, 128, 256, 512],
  space: [0, 4, 8, 16, 32, 64, 128, 256, 512],
};

test('returns outline styles', () => {
  const style = outline({
    theme: {
      ...defaultTheme,
      size: {
        ...defaultTheme?.size,
        thin: 1,
        thick: 4,
      },
      color: {
        primary: 'red',
      },
    },
    outline: 'thick double #32a1ce',
    outlineColor: 'primary',
    outlineOffset: -1,
    outlineWidth: 'thin',
    outlineStyle: 'solid',
  });
  expect(style).toEqual({
    outline: 'thick double #32a1ce',
    outlineColor: 'red',
    outlineOffset: -4,
    outlineWidth: '1px',
    outlineStyle: 'solid',
  });
});
