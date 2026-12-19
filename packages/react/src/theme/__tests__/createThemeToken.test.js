import { renderHook } from '@testing-library/react';
import React from 'react';
import { ThemeProvider, createTheme, useTheme } from '..';

describe('theme.token', () => {
  const token = createTheme({
    space: { inset: 12, undefined: '5px' },
    sizes: { '0.5': '0.5px', keyword: 'auto' },
  }).token;

  it('uses literal defaults for missing tokens before arithmetic', () => {
    expect(token.space(undefined, 8).sub(token.size('missing', '1px')).css()).toBe('calc(8px - 1px)');
    expect(token.size('missing', 0).css()).toBe('0px');
    expect(token.space('missing', '5%').css()).toBe('5%');
    expect(token.color('missing', 'currentColor').css()).toBe('currentColor');
    expect(token.size('missing', 'thin').css()).toBeUndefined();
    expect(token.space('missing', 'inset').css()).toBeUndefined();
    expect(token.size('keyword', '1px').css()).toBeUndefined();
  });

  it('keeps explicit views stable and separate from ambient CSS aliases', () => {
    const theme = createTheme({
      colors: {
        brand: { main: '{labelColor}' },
        labelColor: { _light: '#111', _dark: '#eee' },
        label: '#123', 'label-dark': '#456', 'label-light': '#789',
        fixed: { _light: '#abc' },
      },
      sizes: { indicator: { _light: '1px', _dark: '2px' } },
      cssVariables: { prefix: 'local' },
    });
    expect(theme.withColorMode('dark').token.color('brand').css()).toBe('#eee');
    const wrapper = ({ children }) => <ThemeProvider theme={theme} useCSSVariables>{children}</ThemeProvider>;
    const { result } = renderHook(() => [useTheme(), useTheme({ colorMode: 'dark' })], { wrapper });
    const [ambient, dark] = result.current;
    const light = dark.withColorMode('light');
    expect(ambient.withColorMode('dark')).toBe(dark);
    expect(light.withColorMode('dark')).toBe(dark);
    expect(ambient.token.color('brand').css()).toBe('var(--local-colors-brand)');
    expect(light.token.color('brand').css()).toBe('var(--local-colors-labelColor-light)');
    expect(dark.token.color('brand').css()).toBe('var(--local-colors-labelColor-dark)');
    expect(dark.token.color('label').css()).toBe('var(--local-colors-label)');
    expect(dark.token.color('fixed').css()).toBe('#abc');
    expect(dark.token.size('indicator').scale(2).css()).toBe('calc(var(--local-sizes-indicator-dark) * 2)');
    expect(dark.token.space('3x').css()).toBe('var(--local-space-3x)');
    expect(dark.token.space('3x', 8).css()).toBe('var(--local-space-3x)');
    expect(dark.token.size('indicator', '1px').css()).toBe('var(--local-sizes-indicator-dark)');
    expect(dark.token.color('brand', '#000').css()).toBe('var(--local-colors-labelColor-dark)');
    expect(dark.token.color('missing', '#abc').css()).toBe('#abc');
  });

  it.each([
    ['{ink._light}', 'light', '#fff'],
    ['{colors.ink["_dark"]}', 'dark', '#000'],
  ])('keeps %s bound to the specified mode in both scopes', (main, mode, expected) => {
    const theme = createTheme({
      colors: {
        ink: { _light: '#fff', _dark: '#000' },
        paper: { main },
      },
    });
    const variables = theme.cssVariables;
    expect(variables[`--tonic-colors-ink-${mode}`]).toBe(expected);
    expect(variables['--tonic-colors-paper-main']).toBe(`var(--tonic-colors-ink-${mode})`);
    expect(variables['--tonic-colors-paper']).toBe('var(--tonic-colors-paper-main)');
    for (const scope of ['light', 'dark']) {
      expect(theme.withColorMode(scope).token.color('paper').css()).toBe(expected);
    }
  });

  it('preserves the literal variable name for a single mode leaf', () => {
    const theme = createTheme({
      colors: { ink: { _light: '#fff' }, paper: { main: '{ink._light}' } },
    });
    expect(theme.cssVariables['--tonic-colors-ink-_light']).toBe('#fff');
    expect(theme.cssVariables['--tonic-colors-paper-main']).toBe('var(--tonic-colors-ink-_light)');
  });

  it('keeps the resolved main value when the target scale has no CSS variables', () => {
    const theme = createTheme({
      brand: { ink: '#123' },
      colors: { paper: { main: '{brand.ink}' }, surface: { main: '{paper}' } },
    });
    const variables = theme.cssVariables;
    expect(variables['--tonic-colors-paper-main']).toBe('#123');
    expect(variables['--tonic-colors-paper']).toBe('var(--tonic-colors-paper-main)');
    expect(variables['--tonic-colors-surface-main']).toBe('var(--tonic-colors-paper)');
    expect(theme.token.color('surface').css()).toBe('#123');
  });

  it('uses main for literal decimal and numeric keys without losing mode aliases or zero', () => {
    const theme = createTheme({
      sizes: { '0.5': { main: '{edge}' }, edge: { _light: '1px', _dark: '2px' } },
      space: { 3: { main: 12 }, inset: { main: 0 } },
    });
    const { token } = theme.withColorMode('dark');
    expect(token.space(3).sub(token.size('0.5')).css()).toBe('calc(12px - 2px)');
    expect(token.space('inset').css()).toBe('0px');
    const wrapper = ({ children }) => <ThemeProvider theme={theme} useCSSVariables>{children}</ThemeProvider>;
    const { result } = renderHook(() => useTheme().token, { wrapper });
    expect(result.current.space(3).sub(result.current.size(0.5)).css()).toBe('calc(12px - var(--tonic-sizes-0-5))');
  });

  it('accepts percentages in size and spacing tokens and arithmetic operands', () => {
    const { token } = createTheme({ space: { inset: '5%' }, sizes: { full: '100%', bad: 'x%' } });
    expect(token.size('full').sub('12px').css()).toBe('calc(100% - 12px)');
    expect(token.space('inset').add('5%').css()).toBe('calc(5% + 5%)');
    expect(token.size('full').sub('2.5%').css()).toBe('calc(100% - 2.5%)');
    expect(token.size('bad').css()).toBeUndefined();
    expect(token.space('inset').add('5%%').css()).toBeUndefined();
  });

  it('keeps percentage tokens as CSS variables in mixed expressions', () => {
    const theme = createTheme({ sizes: { full: '100%' }, space: { inset: '5%' } });
    const wrapper = ({ children }) => <ThemeProvider theme={theme} useCSSVariables>{children}</ThemeProvider>;
    const { result } = renderHook(() => useTheme().token, { wrapper });
    const { size, space } = result.current;
    expect(size('full').sub(space('inset')).css()).toBe('calc(var(--tonic-sizes-full) - var(--tonic-space-inset))');
  });

  it('passes CSS function arguments to the browser without evaluating them', () => {
    const $inset = token.space('inset');
    expect($inset.sub('var(--border, calc(1px + 1em))').css()).toBe('calc(12px - var(--border, calc(1px + 1em)))');
    expect($inset.sub('var()').css()).toBeUndefined();
  });

  it('keeps the built-in shadow main as a reference to down', () => {
    const theme = createTheme();
    const variables = theme.cssVariables;
    expect(variables['--tonic-shadows-low']).toBe('var(--tonic-shadows-low-main)');
    expect(variables['--tonic-shadows-low-main']).toBe('var(--tonic-shadows-low-down)');
    for (const mode of ['light', 'dark']) {
      expect(variables[`--tonic-shadows-low-main-${mode}`]).toBeUndefined();
      const view = theme.withColorMode(mode);
      expect(view.get('shadows.low')).toBe(view.get('shadows.low.down'));
    }
  });

  it.each(['{low["down"]}', "{shadows.low['down']}"])('binds %s to the same shadow as dot notation', (main) => {
    const theme = createTheme({ shadows: { sample: { main } } });
    expect(theme.cssVariables['--tonic-shadows-sample-main']).toBe('var(--tonic-shadows-low-down)');
    const dark = theme.withColorMode('dark');
    expect(dark.get('shadows.sample')).toBe(dark.get('shadows.low.down'));
  });

  it('keeps a literal key that matches the entire bracket path', () => {
    const theme = createTheme({
      colors: {
        'tone["base"]': '#123',
        tone: { base: '#456' },
        sample: { main: '{tone["base"]}' },
      },
    });
    expect(theme.token.color('sample').css()).toBe('#123');
    expect(theme.cssVariables['--tonic-colors-sample-main']).toBe('var(--tonic-colors-tone__base__)');
  });

  it.each(['_light', '_dark'])('resolves a single %s target without a dangling CSS alias', (mode) => {
    const theme = createTheme({ colors: { fixed: { main: '{tone}' }, tone: { [mode]: '#abc' } } });
    const wrapper = ({ children }) => <ThemeProvider theme={theme} useCSSVariables>{children}</ThemeProvider>;
    const { result } = renderHook(() => useTheme(), { wrapper });
    const ambient = result.current;
    for (const view of [ambient, ambient.withColorMode('light'), ambient.withColorMode('dark')]) {
      expect(view.token.color('fixed').css()).toBe('#abc');
      expect(view.token.color('fixed.main').css()).toBe('#abc');
    }
  });

  it('resolves primitive and semantic colors without exposing length operations', () => {
    const theme = createTheme({
      colors: { sample: { main: '#123456' }, label: { _light: '#111', _dark: '#eee' } },
      cssVariables: { prefix: 'local' },
    });
    const { color } = theme.token;
    expect(color('sample').css()).toBe('#123456');
    expect(color('label').css()).toBe('#111');
    expect(color(undefined).css()).toBeUndefined();
    expect(color('missing').css()).toBeUndefined();
    const wrapper = ({ children }) => <ThemeProvider theme={theme}>{children}</ThemeProvider>;
    const dark = renderHook(() => useTheme({ colorMode: 'dark' }).token.color('label').css(), { wrapper });
    expect(dark.result.current).toBe('#eee');
    const variables = renderHook(() => useTheme().token.color('label').css(), {
      wrapper: ({ children }) => <ThemeProvider theme={theme} useCSSVariables>{children}</ThemeProvider>,
    });
    expect(variables.result.current).toBe('var(--local-colors-label)');
  });

  it('accepts CSS lengths but not token paths as operands', () => {
    const $inset = token.space('inset');
    expect($inset.add('space.inset').css()).toBeUndefined();
    expect($inset.sub(['sizes', '0.5']).css()).toBeUndefined();
    expect($inset.sub('1q').css()).toBe('calc(12px - 1q)');
  });

  it('preserves grouping and lets consumers reuse the original operands', () => {
    const $inset = token.space('inset');
    const $borderWidth = token.size('0.5');
    expect($inset.sub($borderWidth).scale(2).css()).toBe('calc(calc(12px - 0.5px) * 2)');
    expect($inset.sub($borderWidth.scale(1.5)).css()).toBe('calc(12px - calc(0.5px * 1.5))');
    expect($inset.add(2).css()).toBe('calc(12px + 2px)');
    expect($inset.scale(0).css()).toBe('calc(12px * 0)');
    expect($inset.scale(-1).css()).toBe('calc(12px * -1)');
    expect($inset.css()).toBe('12px');
  });

  it('propagates invalid paths and invalid operands through the entire expression', () => {
    const $inset = token.space('inset');
    for (const path of [['space', undefined], 'sizes.keyword', 'sizes.0.5', 'colors.text.primary', 'missing.key']) {
      expect($inset.sub(path).scale(2).add(1).css()).toBeUndefined();
      expect($inset.sub(path).css()).toBeUndefined();
      expect($inset.add(path).scale(2).css()).toBeUndefined();
    }
    for (const factor of [NaN, Infinity, -Infinity, '2px']) {
      expect($inset.scale(factor).css()).toBeUndefined();
    }
    expect(token.space(undefined).add(1).css()).toBeUndefined();
    expect($inset.sub(token.size('keyword')).css()).toBeUndefined();
    expect($inset.add('solid').css()).toBeUndefined();
  });

  it('keeps variable settings local to the provider and numeric lengths in pixels', () => {
    const theme = createTheme({ space: { inset: 12 }, cssVariables: { prefix: 'local' } });
    const wrapper = ({ children }) => <ThemeProvider theme={theme} useCSSVariables>{children}</ThemeProvider>;
    const { result } = renderHook(() => {
      const { token } = useTheme();
      return token.space('inset').sub(token.size('1q')).css();
    }, { wrapper });
    expect(result.current).toBe('calc(12px - var(--local-sizes-1q))');
    expect(theme.token.size('1q').css()).toBe('.0625rem');
  });
});
