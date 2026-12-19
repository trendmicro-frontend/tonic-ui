import { attachDeprecatedThemeKeys, createBreakpoints } from '@tonic-ui/utils/internal';
import { sx, system } from '@tonic-ui/styled-system/src';

test('standalone style resolvers merge legacy scales without changing the input', () => {
  const theme = Object.freeze({
    colors: { accent: 'red', muted: 'gray' },
    color: { accent: 'blue' },
    fontSizes: { body: '16px' },
  });
  const styles = { color: 'accent', backgroundColor: 'muted', fontSize: 'body' };
  const expected = { color: 'blue', backgroundColor: 'gray', fontSize: '16px' };

  expect(system({ ...styles, theme })).toEqual(expected);
  expect(system.fontSize({ fontSize: 'body', theme })).toEqual({ fontSize: '16px' });
  expect(sx(styles)(theme)).toEqual(expected);
  expect(sx(t => ({ color: t.colors.accent, fontSize: t.fontSize.body }))({ theme }))
    .toEqual({ color: 'blue', fontSize: '16px' });
});

test('composite longhands use normalized scales at every breakpoint', () => {
  const breakpoints = createBreakpoints({ values: { md: 48 }, unit: 'rem' });
  const theme = Object.freeze({
    breakpoints,
    borders: { card: { borderColor: 'brand', borderWidth: 'thin' } },
    colors: { brand: '#123' },
    sizes: { thin: '1px' },
  });
  const expected = { borderColor: '#123', borderWidth: '1px' };
  expect(system({ theme, border: 'card' })).toEqual(expected);
  expect(system({ theme, border: { md: 'card' } })).toEqual({ [breakpoints.gte('md')]: expected });
});

test('a hidden custom getter does not bypass normalization of other scales', () => {
  const get = jest.fn();
  const theme = Object.defineProperty({ sizes: { card: '20px' } }, 'colors', { get });
  expect(system({ theme, width: 'card' })).toEqual({ width: '20px' });
  expect(sx(t => ({ width: t.size.card }))({ theme })).toEqual({ width: '20px' });
  expect(get).not.toHaveBeenCalled();
});

test('sx callbacks share the provider theme, including non-enumerable aliases', () => {
  const breakpoints = createBreakpoints({ values: { md: 48 }, unit: 'rem' });
  const theme = attachDeprecatedThemeKeys({ color: { accent: 'blue' }, breakpoints });
  const accent = current => {
    expect(current).toBe(theme);
    return current.colors.accent;
  };

  expect(sx(current => ({
    color: accent(current),
    backgroundColor: accent,
    _hover: hovered => ({ color: accent(hovered) }),
    borderColor: { md: accent },
  }))({ theme })).toEqual({
    color: 'blue',
    backgroundColor: 'blue',
    '&:hover,&[data-hover]': { color: 'blue' },
    [breakpoints.gte('md')]: { borderColor: 'blue' },
  });
});
