import { renderHook } from '@testing-library/react';
import React from 'react';
import { ThemeProvider, createTheme, useTheme } from '..';

describe('theme.token', () => {
  it.each([false, true])('uses the width scale that owns the length with CSS variables=%s', useCSSVariables => {
    const theme = createTheme({
      cssVariables: { prefix: 'app' },
      borderWidth: { edge: { thin: '3px' }, '2px': '8px', 0: '5px' },
      outlineWidth: { edge: 4 },
      size: { edge: '6px', none: '7px', '2px': '9px' },
    });
    const wrapper = ({ children }) => <ThemeProvider theme={theme} useCSSVariables={useCSSVariables}>{children}</ThemeProvider>;
    const { result } = renderHook(() => useTheme(), { wrapper });
    const { token } = result.current;
    expect(token.borderWidth('edge.thin').css()).toBe(useCSSVariables ? 'var(--app-borderWidth-edge-thin)' : '3px');
    expect(token.outlineWidth('edge').css()).toBe('4px');
    for (const scale of ['borderWidth', 'outlineWidth']) {
      expect(token[scale](1.5).css()).toBe(useCSSVariables ? `var(--app-${scale}-1\\.5)` : '.09375rem');
      expect(token[scale]('2q').css()).toBe(useCSSVariables ? 'var(--app-size-2q)' : '.125rem');
      expect(token[scale]('none').css()).toBeUndefined();
      expect(token[scale](0).css()).toBe('0px');
      expect(token[scale]('2px').css()).toBe('2px');
    }
  });

  it('uses the resolved CSS names for empty and escaped keys', () => {
    const theme = createTheme({
      cssVariables: { prefix: 'app' },
      color: {
        probe: { '': { ink: 'red' }, 'x"y': 'blue' },
        picked: { main: '{color.probe["x\\"y"]}' },
      },
    });
    const wrapper = ({ children }) => <ThemeProvider theme={theme} useCSSVariables>{children}</ThemeProvider>;
    const { result } = renderHook(() => useTheme(), { wrapper });
    const view = result.current;
    expect(view.get('color.probe..ink')).toBe('red');
    expect(view.token.color('probe[].ink').css()).toBe('var(--app-color-probe--ink)');
    expect(view.get('color.picked')).toBe('blue');
    expect(view.token.color('probe["x\\"y"]').css()).toBe('var(--app-color-probe-x_y)');
    expect(view.cssVariables['--app-color-picked-main']).toBe('var(--app-color-probe-x_y)');
  });
  it.each([false, true])('prefers literal bracket keys with CSS variables=%s', useCSSVariables => {
    const theme = createTheme({
      cssVariables: { prefix: 'app' },
      color: {
        'tone["base"]': 'gold',
        tone: { base: 'green' },
        'single["key"]': 'pink',
        pick: { main: '{color.tone["base"]}' },
      },
      shadow: { edge: 'solid {color.tone["base"]}' },
    });
    const wrapper = ({ children }) => <ThemeProvider theme={theme} useCSSVariables={useCSSVariables}>{children}</ThemeProvider>;
    const { result } = renderHook(() => useTheme(), { wrapper });
    const view = result.current;
    expect(view.get('color.tone["base"]')).toBe('gold');
    expect(view.get('color.tone.base')).toBe('green');
    expect(view.get('color.pick')).toBe('gold');
    expect(view.get('shadow.edge')).toBe('solid gold');
    expect(view.cssVariables['--app-color-pick-main']).toBe('var(--app-color-tone__base__)');
    expect(view.token.color('tone["base"]').css()).toBe(useCSSVariables ? 'var(--app-color-tone__base__)' : 'gold');
    expect(view.token.color('single["key"]').css()).toBe(useCSSVariables ? 'var(--app-color-single__key__)' : 'pink');
  });

  it('binds bracket paths to the correct ambient and fixed variables', () => {
    const theme = createTheme({
      cssVariables: { prefix: 'app' },
      color: {
        custom: { ink: { _light: 'red', _dark: 'blue' } },
        'custom::ink::': 'lime',
        'tone["base"]': 'gold',
        tone: { base: 'green' },
      },
    });
    const wrapper = ({ children }) => <ThemeProvider theme={theme} useCSSVariables>{children}</ThemeProvider>;
    const { result } = renderHook(() => useTheme(), { wrapper });
    const view = result.current;
    expect(view.token.color('custom["ink"]').css()).toBe('var(--app-color-custom-ink)');
    expect(view.withColorMode('dark').token.color('custom["ink"]').css()).toBe('var(--app-color-custom-ink-dark)');
    expect(view.token.color('tone["base"]').css()).toBe('var(--app-color-tone__base__)');
  });
  const token = createTheme({
    space: { inset: 12, undefined: '5px' },
    size: { '0.5': '0.5px', keyword: 'auto' },
  }).token;

  it('uses canonical variables for legacy color lookups, including fixed modes', () => {
    const theme = createTheme({ cssVariables: { prefix: 'app' } });
    const wrapper = ({ children }) => <ThemeProvider theme={theme} useCSSVariables>{children}</ThemeProvider>;
    const { result } = renderHook(() => useTheme(), { wrapper });
    const view = result.current;
    expect(view.color.actions).toBeUndefined();
    expect(view.token.color('border.primary').css()).toBe('var(--app-color-border-primary)');
    expect(view.token.color('border._primary.selected').css()).toBe('var(--app-color-border-interactive-primary-selected)');
    expect(view.token.color('_component.keyboardFocused.outerFocusRing').css()).toBe('var(--app-color-component-keyboardFocused-outerFocusRing)');
    expect(view.withColorMode('dark').token.color('border.tertiary').css()).toBe('var(--app-color-border-tertiary-dark)');
    expect(view.color.background._fixed).toBeUndefined();
    expect(view.get('color.background._fixed.light.highest')).toBe(view.color.background.fixed.light.highest);
    expect(view.token.color('actions._fixed.dark.active').css()).toBe('var(--app-color-action-fixed-dark-active)');
    expect(view.withColorMode('dark').token.color('actions.hovered').css()).toBe('var(--app-color-action-hovered-dark)');
    expect(view.toColorMode('dark').useCSSVariables).toBe(true);
    expect(theme.cssVariables['--app-color-actions-hovered']).toBeUndefined();
  });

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
      color: {
        brand: { main: '{labelColor}' },
        labelColor: { _light: '#111', _dark: '#eee' },
        label: '#123', 'label-dark': '#456', 'label-light': '#789',
        fixed: { _light: '#abc' },
      },
      size: { indicator: { _light: '1px', _dark: '2px' } },
      cssVariables: { prefix: 'local' },
    });
    expect(theme.withColorMode('dark').token.color('brand').css()).toBe('#eee');
    const wrapper = ({ children }) => <ThemeProvider theme={theme} useCSSVariables>{children}</ThemeProvider>;
    const { result } = renderHook(() => [useTheme(), useTheme({ colorMode: 'dark' })], { wrapper });
    const [ambient, dark] = result.current;
    const light = dark.withColorMode('light');
    expect(ambient.withColorMode('dark')).toBe(dark);
    expect(light.withColorMode('dark')).toBe(dark);
    expect(ambient.token.color('brand').css()).toBe('var(--local-color-brand)');
    expect(light.token.color('brand').css()).toBe('var(--local-color-labelColor-light)');
    expect(dark.token.color('brand').css()).toBe('var(--local-color-labelColor-dark)');
    expect(dark.token.color('label').css()).toBe('var(--local-color-label)');
    expect(dark.token.color('fixed').css()).toBe('#abc');
    expect(dark.token.size('indicator').scale(2).css()).toBe('calc(var(--local-size-indicator-dark) * 2)');
    expect(dark.token.space('3x').css()).toBe('var(--local-space-3x)');
    expect(dark.token.space('3x', 8).css()).toBe('var(--local-space-3x)');
    expect(dark.token.size('indicator', '1px').css()).toBe('var(--local-size-indicator-dark)');
    expect(dark.token.color('brand', '#000').css()).toBe('var(--local-color-labelColor-dark)');
    expect(dark.token.color('missing', '#abc').css()).toBe('#abc');
  });

  it.each([
    ['{ink._light}', 'light', '#fff'],
    ['{color.ink["_dark"]}', 'dark', '#000'],
  ])('keeps %s bound to the specified mode in both scopes', (main, mode, expected) => {
    const theme = createTheme({
      color: {
        ink: { _light: '#fff', _dark: '#000' },
        paper: { main },
      },
    });
    const variables = theme.cssVariables;
    expect(variables[`--tonic-color-ink-${mode}`]).toBe(expected);
    expect(variables['--tonic-color-paper-main']).toBe(`var(--tonic-color-ink-${mode})`);
    expect(variables['--tonic-color-paper']).toBe('var(--tonic-color-paper-main)');
    for (const scope of ['light', 'dark']) {
      expect(theme.withColorMode(scope).token.color('paper').css()).toBe(expected);
    }
  });

  it('preserves the literal variable name for a single mode leaf', () => {
    const theme = createTheme({
      color: { ink: { _light: '#fff' }, paper: { main: '{ink._light}' } },
    });
    expect(theme.cssVariables['--tonic-color-ink-_light']).toBe('#fff');
    expect(theme.cssVariables['--tonic-color-paper-main']).toBe('var(--tonic-color-ink-_light)');
  });

  it('skips main aliases to null CSS targets but keeps zero targets', () => {
    const theme = createTheme({
      color: { empty: null, alias: { main: '{empty}' } },
      size: { zero: 0, inset: { main: '{zero}' } },
    });
    expect(theme.toColorMode().get('color.alias', 'fallback')).toBeNull();
    expect(theme.cssVariables['--tonic-color-empty']).toBeUndefined();
    expect(theme.cssVariables['--tonic-color-alias-main']).toBeUndefined();
    expect(theme.cssVariables['--tonic-color-alias']).toBeUndefined();
    expect(theme.cssVariables['--tonic-size-inset-main']).toBe('var(--tonic-size-zero)');
  });
  it('binds a custom scale mode pair locally and reuses it through a second alias', () => {
    const theme = createTheme({
      cssVariables: { prefix: 'app' },
      brand: { ink: { _dark: 'red', _light: 'blue' } },
      color: { surface: { main: '{paper}' }, paper: { main: '{brand.ink}' } },
    });
    const wrapper = ({ children }) => <ThemeProvider theme={theme} useCSSVariables>{children}</ThemeProvider>;
    const { result } = renderHook(() => useTheme(), { wrapper });
    expect(theme.cssVariables['--app-color-surface-main']).toBe('var(--app-color-paper)');
    expect(result.current.token.color('surface').css()).toBe('var(--app-color-surface)');
    for (const [mode, value] of [['dark', 'red'], ['light', 'blue']]) {
      const leaf = '--app-color-paper-main-' + mode;
      expect(theme.cssVariables[leaf]).toBe(value);
      expect(result.current.withColorMode(mode).token.color('surface').css()).toBe('var(' + leaf + ')');
    }
  });

  it.each(['light', 'dark'])('omits dangling aliases when the %s mode is null', mode => {
    const other = mode === 'light' ? 'dark' : 'light';
    const theme = createTheme({
      cssVariables: { prefix: 'app' },
      color: { ink: { ['_' + mode]: null, ['_' + other]: 'red' }, alias: { main: '{ink}' } },
    });
    expect(theme.toColorMode(mode).get('color.alias')).toBeNull();
    expect(theme.toColorMode(other).get('color.alias')).toBe('red');
    expect(theme.cssVariables['--app-color-ink-' + other]).toBe('red');
    expect(theme.cssVariables['--app-color-ink-' + mode]).toBeUndefined();
    expect(theme.cssVariables['--app-color-ink']).toBeUndefined();
    expect(theme.cssVariables['--app-color-alias-main']).toBeUndefined();
    expect(theme.cssVariables['--app-color-alias']).toBeUndefined();
  });

  it('keeps the resolved main value when the target scale has no CSS variables', () => {
    const theme = createTheme({
      brand: { ink: '#123' },
      color: { paper: { main: '{brand.ink}' }, surface: { main: '{paper}' } },
    });
    const variables = theme.cssVariables;
    expect(variables['--tonic-color-paper-main']).toBe('#123');
    expect(variables['--tonic-color-paper']).toBe('var(--tonic-color-paper-main)');
    expect(variables['--tonic-color-surface-main']).toBe('var(--tonic-color-paper)');
    expect(theme.token.color('surface').css()).toBe('#123');
  });

  it('uses main for literal decimal and numeric keys without losing mode aliases or zero', () => {
    const theme = createTheme({
      size: { '0.5': { main: '{edge}' }, edge: { _light: '1px', _dark: '2px' } },
      space: { 3: { main: 12 }, inset: { main: 0 } },
    });
    const { token } = theme.withColorMode('dark');
    expect(token.space(3).sub(token.size('0.5')).css()).toBe('calc(12px - 2px)');
    expect(token.space('inset').css()).toBe('0px');
    const wrapper = ({ children }) => <ThemeProvider theme={theme} useCSSVariables>{children}</ThemeProvider>;
    const { result } = renderHook(() => useTheme().token, { wrapper });
    expect(result.current.space(3).sub(result.current.size(0.5)).css()).toBe('calc(12px - var(--tonic-size-0\\.5))');
  });

  it('accepts percentages in size and spacing tokens and arithmetic operands', () => {
    const { token } = createTheme({ space: { inset: '5%' }, size: { full: '100%', bad: 'x%' } });
    expect(token.size('full').sub('12px').css()).toBe('calc(100% - 12px)');
    expect(token.space('inset').add('5%').css()).toBe('calc(5% + 5%)');
    expect(token.size('full').sub('2.5%').css()).toBe('calc(100% - 2.5%)');
    expect(token.size('bad').css()).toBeUndefined();
    expect(token.space('inset').add('5%%').css()).toBeUndefined();
  });

  it('keeps percentage tokens as CSS variables in mixed expressions', () => {
    const theme = createTheme({ size: { full: '100%' }, space: { inset: '5%' } });
    const wrapper = ({ children }) => <ThemeProvider theme={theme} useCSSVariables>{children}</ThemeProvider>;
    const { result } = renderHook(() => useTheme().token, { wrapper });
    const { size, space } = result.current;
    expect(size('full').sub(space('inset')).css()).toBe('calc(var(--tonic-size-full) - var(--tonic-space-inset))');
  });

  it('passes CSS function arguments to the browser without evaluating them', () => {
    const $inset = token.space('inset');
    expect($inset.sub('var(--border, calc(1px + 1em))').css()).toBe('calc(12px - var(--border, calc(1px + 1em)))');
    expect($inset.sub('var()').css()).toBeUndefined();
  });

  it('keeps the built-in shadow main as a reference to down', () => {
    const theme = createTheme();
    const variables = theme.cssVariables;
    expect(variables['--tonic-shadow-low']).toBe('var(--tonic-shadow-low-main)');
    expect(variables['--tonic-shadow-low-main']).toBe('var(--tonic-shadow-low-down)');
    for (const mode of ['light', 'dark']) {
      expect(variables[`--tonic-shadow-low-main-${mode}`]).toBeUndefined();
      const view = theme.withColorMode(mode);
      expect(view.get('shadow.low')).toBe(view.get('shadow.low.down'));
    }
  });

  it.each(['{low["down"]}', "{shadow.low['down']}"])('binds %s to the same shadow as dot notation', (main) => {
    const theme = createTheme({ shadow: { sample: { main } } });
    expect(theme.cssVariables['--tonic-shadow-sample-main']).toBe('var(--tonic-shadow-low-down)');
    const dark = theme.withColorMode('dark');
    expect(dark.get('shadow.sample')).toBe(dark.get('shadow.low.down'));
  });

  it('binds an interpolated main in ambient and fixed modes without duplicating direct aliases', () => {
    const theme = createTheme({
      cssVariables: { prefix: 'app' },
      color: {
        ink: { _dark: 'white', _light: 'black' },
        tint: { main: 'color-mix(in srgb, {color.ink} 50%, transparent)' },
        copy: { main: '{tint}' },
      },
      shadow: { custom: { main: '0 1px 4px {color.ink}' } },
    });
    const wrapper = ({ children }) => <ThemeProvider theme={theme} useCSSVariables>{children}</ThemeProvider>;
    const { result } = renderHook(() => useTheme(), { wrapper });
    const variables = theme.cssVariables;
    expect(variables['--app-shadow-custom']).toBe('var(--app-shadow-custom-main)');
    expect(variables['--app-shadow-custom-main']).toBe('var(--app-shadow-custom-main-light)');
    expect(variables['--app-color-copy-main']).toBe('var(--app-color-tint)');
    expect(result.current.token.color('tint').css()).toBe('var(--app-color-tint)');
    for (const [mode, ink] of [['dark', 'white'], ['light', 'black']]) {
      const view = result.current.withColorMode(mode);
      expect(variables['--app-shadow-custom-main-' + mode]).toBe('0 1px 4px ' + ink);
      expect(variables['--app-color-copy-main-' + mode]).toBeUndefined();
      expect(variables['--app-color-tint-main-' + mode]).toBe(view.get('color.tint'));
      for (const path of ['tint', 'tint.main', 'copy']) {
        expect(view.token.color(path).css()).toBe('var(--app-color-tint-main-' + mode + ')');
      }
    }
  });

  it('keeps a literal key that matches the entire bracket path', () => {
    const theme = createTheme({
      color: {
        'tone["base"]': '#123',
        tone: { base: '#456' },
        sample: { main: '{tone["base"]}' },
      },
    });
    expect(theme.token.color('sample').css()).toBe('#123');
    expect(theme.cssVariables['--tonic-color-sample-main']).toBe('var(--tonic-color-tone__base__)');
  });

  it.each(['_light', '_dark'])('resolves a single %s target without a dangling CSS alias', (mode) => {
    const theme = createTheme({ color: { fixed: { main: '{tone}' }, tone: { [mode]: '#abc' } } });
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
      color: { sample: { main: '#123456' }, label: { _light: '#111', _dark: '#eee' } },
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
    expect(variables.result.current).toBe('var(--local-color-label)');
  });

  it('accepts CSS lengths but not token paths as operands', () => {
    const $inset = token.space('inset');
    expect($inset.add('space.inset').css()).toBeUndefined();
    expect($inset.sub(['size', '0.5']).css()).toBeUndefined();
    expect($inset.sub('1q').css()).toBe('calc(12px - 1q)');
  });

  it('preserves grouping and lets consumers reuse the original operands', () => {
    const $inset = token.space('inset');
    const $borderWidth = token.size('0.5');
    expect($inset.sub($borderWidth).scale(2).css()).toBe('calc(calc(12px - 0.5px) * 2)');
    expect($inset.sub($borderWidth.scale(1.5)).css()).toBe('calc(12px - calc(0.5px * 1.5))');
    expect($inset.add(2).css()).toBe('calc(12px + 2px)');
    expect($inset.scale(0).css()).toBe('calc(12px * 0)');
    expect($inset.negate().css()).toBe('calc(12px * -1)');
    expect($inset.sub(16).negate().css()).toBe('calc(calc(12px - 16px) * -1)');
    expect(token.size('missing').negate().css()).toBeUndefined();
    expect($inset.css()).toBe('12px');
  });

  it('propagates invalid paths and invalid operands through the entire expression', () => {
    const $inset = token.space('inset');
    for (const path of [['space', undefined], 'size.keyword', 'size.0.5', 'color.text.primary', 'missing.key']) {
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
    expect(result.current).toBe('calc(12px - var(--local-size-1q))');
    expect(theme.token.size('1q').css()).toBe('.0625rem');
  });
});
