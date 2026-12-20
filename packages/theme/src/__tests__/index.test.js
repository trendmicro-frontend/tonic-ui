import defaultExport, { createTheme } from '@tonic-ui/theme/src';

test('should match expected exports', () => {
  const moduleExport = require('../index');

  const expectedExports = [
    'createTheme',
    'default',
  ];

  const receivedExports = Object.keys(moduleExport);

  expect(receivedExports.sort()).toEqual(expectedExports.sort());
});

test('the default export must have all properties defined in the theme object', () => {
  const { breakpoints, containerQueries, ...tokens } = createTheme('rem');
  const { breakpoints: defaults, containerQueries: defaultQueries, ...defaultTokens } = defaultExport;
  expect(tokens).toEqual(defaultTokens);
  expect(breakpoints).toMatchObject({
    values: defaults.values, keys: defaults.keys, unit: defaults.unit,
  });
  expect(breakpoints.gte('md')).toBe(defaults.gte('md'));
  expect(defaultQueries.gte('sm')).toBe('@container (width >= 40rem)');
  expect(containerQueries.gte('sm')).toBe(defaultQueries.gte('sm'));

  expect(defaultExport).toHaveProperty('border');
  expect(defaultExport).toHaveProperty('breakpoints');
  expect(defaultExport).toHaveProperty('color');
  expect(defaultExport).toHaveProperty('fontFamily');
  expect(defaultExport).toHaveProperty('fontSize');
  expect(defaultExport).toHaveProperty('fontWeight');
  expect(defaultExport).toHaveProperty('lineHeight');
  expect(defaultExport).toHaveProperty('outline');
  expect(defaultExport).toHaveProperty('radius');
  expect(defaultExport).toHaveProperty('shadow');
  expect(defaultExport).toHaveProperty('size');
  expect(defaultExport).toHaveProperty('space');
  expect(defaultExport).toHaveProperty('zIndex');
});

test('the standalone preset locks both query snapshots', () => {
  const custom = createTheme('px');
  for (const key of ['breakpoints', 'containerQueries']) {
    expect(Object.getOwnPropertyDescriptor(defaultExport, key)).toEqual({
      value: defaultExport[key], enumerable: true, configurable: false, writable: false,
    });
    expect(Reflect.set(defaultExport, key, custom[key])).toBe(false);
  }
  expect(defaultExport.breakpoints.gte('md')).toBe('@media (width >= 48rem)');
  expect(defaultExport.containerQueries.gte('md')).toBe('@container (width >= 48rem)');
});

test.each(['px', 'rem'])('exposes read-only aliases on %s presets without duplicating scales', (unit) => {
  const theme = createTheme(unit);
  expect(theme.fontSizes).toBe(theme.fontSize);
  expect(theme.colors).toBe(theme.color);
  expect(theme.radii).toBe(theme.radius);
  expect(theme.shadows).toBe(theme.shadow);
  expect(Object.keys(theme)).not.toContain('colors');
  expect(Reflect.set(theme, 'colors', {})).toBe(false);
  expect(theme).not.toHaveProperty('letterSpacings');
  expect(theme.color['red:70']).toBe('#d71920');
  expect(theme.color['white:primary']).toBe('rgba(255, 255, 255, .92)');
});
