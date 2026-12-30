import { createBreakpoints } from '@tonic-ui/utils/internal';
import layout from '../layout';

const defaultTheme = {
  breakpoints: createBreakpoints({ values: { sm: 40, md: 52, lg: 64 }, unit: 'em' }),
  size: [0, 4, 8, 16, 32, 64, 128, 256, 512],
};

test.each([
  'blockSize', 'inlineSize', 'minBlockSize', 'minInlineSize', 'maxBlockSize', 'maxInlineSize',
])('resolves %s from the size scale and preserves raw CSS lengths', (property) => {
  const theme = { ...defaultTheme, size: { '1q': '0.0625rem' } };
  expect(layout({ theme, [property]: '1q' })).toEqual({ [property]: '0.0625rem' });
  expect(layout({ theme, [property]: '50%' })).toEqual({ [property]: '50%' });
});

test('returns layout styles', () => {
  const style = layout({
    theme: { ...defaultTheme },
    width: '100%',
    height: '100%',
    minWidth: 2,
    maxWidth: 5,
    minHeight: 0,
    maxHeight: 6,
  });
  expect(style).toEqual({
    width: '100%',
    height: '100%',
    minWidth: 8,
    maxWidth: 64,
    minHeight: 0,
    maxHeight: 128,
  });
});

test('returns responsive values', () => {
  const style = layout({
    theme: { ...defaultTheme },
    width: { _: '100%', sm: '50%', md: '25%' },
    minHeight: 32,
    maxWidth: 768,
  });
  expect(style).toEqual({
    width: '100%',
    maxWidth: 768,
    minHeight: 32,
    '@media (width >= 40em)': {
      width: '50%',
    },
    '@media (width >= 52em)': {
      width: '25%',
    },
  });
});

test('returns 0 from theme.size', () => {
  const style = layout({
    theme: {
      ...defaultTheme,
      size: [24, 48, 96],
    },
    width: 0,
    height: 0,
  });
  expect(style).toEqual({
    width: 24,
    height: 24,
  });
});

test('w prop overrides width prop', () => {
  const styles = layout({
    theme: { ...defaultTheme },
    width: 200,
    w: 100,
  });
  expect(styles).toEqual({
    width: 100,
  });
});

test('h prop overrides height prop', () => {
  const styles = layout({
    theme: { ...defaultTheme },
    height: 200,
    h: 100,
  });
  expect(styles).toEqual({
    height: 100,
  });
});
