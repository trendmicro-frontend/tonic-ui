import { useTheme as useEmotionTheme } from '@emotion/react';
import { render, renderHook } from '@tonic-ui/react/test-utils/render';
import { Box, ThemeProvider, createTheme, useTheme } from '@tonic-ui/react/src';
import preset, { createTheme as createPreset } from '@tonic-ui/theme';
import React, { StrictMode } from 'react';

test.each([true, false])('renders legacy color paths with canonical CSS enabled=%s', useCSSVariables => {
  const theme = createTheme({ color: { action: { hovered: 'navy' } } });
  const { getByText } = render(
    <ThemeProvider theme={theme} useCSSVariables={useCSSVariables}>
      <Box color="actions.hovered" sx={{ backgroundColor: 'actions.hovered' }}>Legacy path</Box>
    </ThemeProvider>
  );
  const expected = useCSSVariables ? 'var(--tonic-color-action-hovered)' : 'navy';
  expect(getByText('Legacy path')).toHaveStyleRule('color', expected);
  expect(getByText('Legacy path')).toHaveStyleRule('background-color', expected);
});

const aliases = {
  colors: 'color', fonts: 'fontFamily', fontSizes: 'fontSize', fontWeights: 'fontWeight',
  lineHeights: 'lineHeight', sizes: 'size', borders: 'border', outlines: 'outline',
  shadows: 'shadow', radii: 'radius', zIndices: 'zIndex',
};

test('normalizes only own enumerable scale keys per layer, without changing caller data', () => {
  const red = Object.freeze({ colors: Object.freeze({ brand: 'red', accent: 'pink' }) });
  const blue = Object.freeze({ color: Object.freeze({ brand: 'blue', link: 'navy' }) });
  expect(createTheme(blue, red).color.brand).toBe('red');
  expect(createTheme(red, blue).color.brand).toBe('blue');
  for (const layer of [{ ...red, ...blue }, { ...blue, ...red }]) {
    expect(createTheme(Object.freeze(layer)).color).toMatchObject({ brand: 'blue', accent: 'pink', link: 'navy' });
  }
  const layer = Object.create(red);
  for (const key of ['fontSizes', 'breakpoints', 'cssVariables']) {
    Object.defineProperty(layer, key, {
      get() {
        throw new Error('hidden');
      },
    });
  }
  layer.chart = { colors: { brand: 'orange' } };
  const theme = createTheme(blue, Object.freeze(layer));
  expect(theme.color.brand).toBe('blue');
  expect(createTheme(layer).color.brand).toBeUndefined();
  expect(theme.chart.colors).toEqual({ brand: 'orange' });
  expect(theme.fontSize.md).toBe('1rem');
  const shared = Object.freeze({ edge: '1px' });
  expect(createTheme({ size: shared, sizes: shared }).size.edge).toBe('1px');
});

test('preserves replacement values and nested map precedence', () => {
  const theme = createTheme({
    sizes: { numeric: 12, empty: '4px', clear: '8px', missing: '9px', steps: [1, 2], label: { a: 1 } },
    size: { numeric: 0, empty: '', clear: null, missing: undefined, steps: [3], label: { b: false } },
    letterSpacings: ['.1em', '.2em'], letterSpacing: ['.3em'],
  });
  expect(theme.size).toMatchObject({ numeric: 0, empty: '', clear: null, missing: undefined, steps: [3], label: { a: 1, b: false } });
  expect(theme.letterSpacing).toEqual(['.3em']);
  expect(theme.letterSpacings).toBe(theme.letterSpacing);
  expect(createTheme({ letterSpacings: { tight: -1 }, letterSpacing: null }).letterSpacing).toBeNull();
  expect(createTheme({ letterSpacings: { tight: -1 }, letterSpacing: undefined }).letterSpacing).toBeUndefined();
});

test('keeps aliases on their own views, not on copies or serialized output', () => {
  const theme = createTheme({ colors: { label: { _light: 'white', _dark: 'black' } } });
  for (const view of [preset, createPreset('px'), theme, theme.toColorMode(), theme.withColorMode('dark')]) {
    const copy = { ...view };
    const data = JSON.parse(JSON.stringify(view));
    for (const [old, key] of Object.entries(aliases)) {
      expect(view[old]).toBe(view[key]);
      expect(Object.getOwnPropertyDescriptor(view, old)).toMatchObject({
        enumerable: false, configurable: true, get: expect.any(Function), set: undefined,
      });
      expect(copy).not.toHaveProperty(old);
      expect(data).not.toHaveProperty(old);
      expect(data).toHaveProperty(key);
    }
    expect(view).not.toHaveProperty('letterSpacings');
  }
  const { fontSizes } = theme;
  expect(fontSizes).toBe(theme.fontSize);
  expect(theme.toColorMode('dark')).toBe(theme.withColorMode('dark'));
  expect(theme.toColorMode('dark').get('colors.label')).toBe('black');
  expect(theme.toColorMode('light').get('color.label')).toBe('white');
  expect(theme.toColorMode().get('colors.red.600')).toBe('#dd1128');
  expect(createTheme(theme).toColorMode('dark').get('colors.label')).toBe('black');
});

test('keeps flat application colors distinct from v3 shades in both modes', () => {
  const theme = createTheme();
  for (const mode of ['light', 'dark']) {
    const view = theme.toColorMode(mode);
    expect(view.get('color.red:70')).toBe('#d71920');
    expect(view.get('colors.red:70')).toBe('#d71920');
    expect(view.get('color.red.700')).toBe('#a9071b');
  }
  expect(theme.cssVariables['--tonic-color-red_70']).toBe('#d71920');
  expect(theme.cssVariables['--tonic-colors-red_70']).toBeUndefined();
});

test.each([true, false])('renders an application flat color with useCSSVariables=%s', useCSSVariables => {
  const { getByText } = render(
    <ThemeProvider theme={createTheme()} useCSSVariables={useCSSVariables}>
      <Box color="red:70">Legacy app</Box>
    </ThemeProvider>
  );
  expect(getByText('Legacy app')).toHaveStyleRule('color', useCSSVariables ? 'var(--tonic-color-red_70)' : '#d71920');
});

test.each([true, false])('clears corners with the default none radius, CSS variables=%s', useCSSVariables => {
  const theme = createTheme();
  expect(theme.cssVariables['--tonic-radius-none']).toBe(0);
  expect(theme.cssVariables['--tonic-radii-none']).toBeUndefined();
  const { getByText } = render(
    <ThemeProvider theme={theme} useCSSVariables={useCSSVariables}>
      <Box borderRadius="none">Square</Box>
    </ThemeProvider>
  );
  expect(getByText('Square')).toHaveStyleRule('border-radius', useCSSVariables ? 'var(--tonic-radius-none)' : '0');
});

test('accepts explicit overrides without emitting plural variables', () => {
  const theme = createTheme({
    colors: { 'red:70': 'maroon', 'light gray': '#eee' }, radii: { circle: '50%', none: 0 }, shadows: { none: 'none' },
    cssVariables: { prefix: 'app', rootSelector: '#app' },
  });
  expect(theme.cssVariables).toMatchObject({
    '--app-color-red_70': 'maroon', '--app-color-light_gray': '#eee',
    '--app-radius-circle': '50%', '--app-radius-none': 0, '--app-shadow-none': 'none',
  });
  expect(theme.cssVariables['--app-colors-red_70']).toBeUndefined();
  expect(theme.cssVariables['--app-color-red_60']).toBe('#e52630');
  expect(theme.rootSelector).toBe('#app');
});

test.each([true, false])('renders circular corners with useCSSVariables=%s', useCSSVariables => {
  const { container } = render(
    <ThemeProvider theme={createTheme()} useCSSVariables={useCSSVariables}>
      <Box sx={theme => ({ borderRadius: 'circular', width: theme.sizes['2x'] })} />
      <Box borderRadius="circle" />
    </ThemeProvider>
  );
  expect(container.firstChild).toHaveStyleRule('border-radius', useCSSVariables ? 'var(--tonic-radius-circular)' : '624.9375rem');
  expect(container.lastChild).toHaveStyleRule('border-radius', useCSSVariables ? 'var(--tonic-radius-circle)' : '50%');
});

test('emits one variable per canonical name and only binds existing targets', () => {
  const { cssVariables } = createTheme();
  expect(cssVariables['--tonic-radius-circular']).toBe('624.9375rem');
  expect(cssVariables['--tonic-radius-circle']).toBe('50%');
  const names = Object.keys(cssVariables);
  const scales = new Set([...Object.values(aliases), 'space', 'borderWidth', 'outlineWidth']);
  const invalid = names.filter(name => !scales.has(name.split('-')[3]));
  expect(invalid).toEqual([]);
  const expected = [];
  const collect = (value, name) => {
    if (typeof value !== 'object') {
      expected.push(name);
    } else if ('_light' in value && '_dark' in value) {
      expected.push(name, `${name}-light`, `${name}-dark`);
    } else {
      if ('main' in value) {
        expected.push(name);
      }
      for (const [key, child] of Object.entries(value)) {
        const segment = key === '1.5' ? '1\\.5' : key.replace(/\./g, '-').replace(/[: ]/g, '_');
        collect(child, `${name}-${segment}`);
      }
    }
  };
  for (const scale of scales) {
    collect(preset[scale], `--tonic-${scale}`);
  }
  expect(names.sort()).toEqual(expected.sort());
  const values = Object.values(cssVariables).join('\n');
  expect(values).not.toMatch(/\{[^{}]+\}/);
  const targets = [...values.matchAll(/var\((--[^,)]+)/g)].map(match => match[1]);
  expect(targets.filter(name => cssVariables[name] === undefined)).toEqual([]);
  expect(cssVariables['--tonic-shadow-low-main']).toBe('var(--tonic-shadow-low-down)');
});

test('keeps raw Emotion and resolved mode aliases through nested providers', () => {
  const outer = createTheme({ chart: { label: 'outer' }, letterSpacings: { tight: '-1px' } });
  const inner = { colors: { label: { _dark: 'navy', _light: 'skyblue' } } };
  const wrapper = ({ children }) => (
    <ThemeProvider theme={outer}>
      <ThemeProvider theme={inner} useCSSVariables>{children}</ThemeProvider>
    </ThemeProvider>
  );
  const { result } = renderHook(() => [useEmotionTheme(), useTheme(), useTheme({ colorMode: 'dark' })], { wrapper });
  const [emotion, light, dark] = result.current;
  expect(emotion.chart.label).toBe('outer');
  expect(emotion.letterSpacings.tight).toBe('-1px');
  expect(emotion.colors.label).toEqual({ _light: 'skyblue', _dark: 'navy' });
  expect(light.colors.label).toBe('skyblue');
  expect(dark.colors.label).toBe('navy');
  expect(emotion.toColorMode('light')).toBe(light);
  for (const view of result.current) {
    expect(view.fontSizes).toBe(view.fontSize);
    expect(view.colors).toBe(view.color);
    expect(view.toColorMode('light')).toBe(light);
    expect(Reflect.set(view, 'breakpoints', {})).toBe(false);
    expect(Reflect.set(view, 'colors', {})).toBe(false);
  }
  const { getByText } = render(<Box sx={{ letterSpacing: 'tight', color: 'label' }}>Example</Box>, { wrapper });
  expect(getByText('Example')).toHaveStyleRule('letter-spacing', '-1px');
  expect(getByText('Example')).toHaveStyleRule('color', 'var(--tonic-color-label)');
});

test('warns once per key in development across input, Strict Mode and reads, never for canonical use', () => {
  const env = process.env.NODE_ENV;
  const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
  try {
    process.env.NODE_ENV = 'development';
    const canonical = createTheme({ fontSize: { card: '1rem' } });
    JSON.stringify(createTheme(canonical));
    expect(canonical.cssVariables['--tonic-fontSize-card']).toBe('1rem');
    expect(warn).not.toHaveBeenCalled();
    const wrapper = ({ children }) => (
      <StrictMode><ThemeProvider theme={{ fontSizes: { card: '2rem' } }}>{children}</ThemeProvider></StrictMode>
    );
    const { result } = renderHook(() => useTheme().fontSizes.card, { wrapper });
    expect(result.current).toBe('2rem');
    expect(preset.fontSizes.md).toBe('1rem');
    expect(canonical.toColorMode().get('colors.red.600')).toBe('#dd1128');
    expect(createTheme({ colors: { brand: 'red' } }).color.brand).toBe('red');
    expect(warn.mock.calls).toEqual([
      ['[Tonic UI] The "fontSizes" theme key is deprecated. Use "fontSize" instead.'],
      ['[Tonic UI] The "colors" theme key is deprecated. Use "color" instead.'],
    ]);
    warn.mockClear();
    process.env.NODE_ENV = 'production';
    expect(createTheme({ radii: { badge: '50%' } }).radii.badge).toBe('50%');
    expect(preset.fontWeights.bold).toBe(700);
    expect(warn).not.toHaveBeenCalled();
  } finally {
    process.env.NODE_ENV = env;
    warn.mockRestore();
  }
});
