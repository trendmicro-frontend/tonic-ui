import React from 'react';
import { Box, TonicProvider, useTheme } from '@tonic-ui/react/src';
import { render } from '@tonic-ui/react/test-utils/render';
import { TONIC_THEME } from '../constants';
import createTheme from '../createTheme';

describe('createTheme', () => {
  it.each(['dark', 'light'])('resolves nested color aliases in a %s shadow', mode => {
    const theme = createTheme({
      color: { label: '{text.primary}' },
      shadow: { custom: '0 1px {color.text.fixed.dark.primary}, 0 2px {color.label}' },
    });
    const view = theme.toColorMode(mode);
    const expected = '0 1px ' + view.get('color.text.fixed.dark.primary') + ', 0 2px ' + view.get('color.text.primary');
    expect(view.get('shadow.custom')).toBe(expected);
    expect(theme.cssVariables['--tonic-shadow-custom-' + mode]).toBe(expected);
  });

  it('resolves embedded semantic colors for each mode and emits matching CSS values', () => {
    const theme = createTheme({
      color: { ink: { _dark: 'white', _light: 'black' }, paper: { _dark: 'navy', _light: 'ivory' } },
      shadow: { custom: '0 1px 4px color-mix(in srgb, {colors.ink} 50%, {color.paper})' },
    });
    for (const [mode, expected] of [['dark', 'white 50%, navy'], ['light', 'black 50%, ivory']]) {
      const shadow = '0 1px 4px color-mix(in srgb, ' + expected + ')';
      expect(theme.toColorMode(mode).get('shadow.custom')).toBe(shadow);
      expect(theme.cssVariables['--tonic-shadow-custom-' + mode]).toBe(shadow);
    }
  });

  it('keeps a legacy color override separate from the public preset path', () => {
    const view = createTheme({ colors: { actions: { hovered: 'tomato' } } }).toColorMode('light');
    expect(view.get('color.actions.hovered')).toBe('tomato');
    expect(view.get('color.action.hovered')).toBe(createTheme().toColorMode('light').get('color.action.hovered'));
  });
  const defaultThemeScales = [
    'border',
    'breakpoints',
    'color',
    'fontFamily',
    'fontSize',
    'fontWeight',
    'lineHeight',
    'outline',
    'radius',
    'shadow',
    'size',
    'space',
    'zIndex',
  ];

  it('should create a default theme', () => {
    const theme = createTheme();
    defaultThemeScales.forEach(scale => expect(theme).toHaveProperty(scale));
  });

  it('resolves every default mode leaf to a primitive without token references', () => {
    const theme = createTheme();
    const invalid = {};
    const check = (node, path) => {
      for (const [key, value] of Object.entries(node)) {
        const name = `${path}.${key}`;
        if (key === '_light' || key === '_dark') {
          if (!['string', 'number', 'boolean'].includes(typeof value) || /\{[^{}]+\}/.test(value)) {
            invalid[name] = value;
          }
        } else if (value && typeof value === 'object') {
          check(value, name);
        }
      }
    };
    check(theme, 'theme');
    expect(invalid).toStrictEqual({});
    for (const level of ['high', 'medium', 'low']) {
      const { chart, _gradient } = theme.color.riskLevel[level];
      expect(_gradient.opaque).toEqual(chart);
    }
  });

  it('replaces breakpoint values and rebuilds helpers without mutating the original', () => {
    const values = { xl: 80, sm: 0, md: 48 };
    const original = createTheme({ breakpoints: { values, unit: 'em' } });
    const extended = createTheme(original, { breakpoints: { values: { lg: 64, xl: 80 } } });
    values.sm = 1;

    expect(original.breakpoints.keys).toEqual(['sm', 'md', 'xl']);
    expect(original.breakpoints.gte('sm')).toBe('@media (width >= 0em)');
    expect(original.breakpoints.values.lg).toBeUndefined();
    expect(extended.breakpoints.lt('lg')).toBe('@media (width < 64px)');
    expect(extended.breakpoints.values.sm).toBeUndefined();
  });

  it('uses custom breakpoint names in queries and responsive props', () => {
    const theme = createTheme({ breakpoints: { values: { desktop: 1200, tablet: 640, mobile: 0 } } });
    const { breakpoints, containerQueries } = theme.toColorMode('light');
    expect(breakpoints.keys).toEqual(['mobile', 'tablet', 'desktop']);
    expect(breakpoints.only('tablet')).toBe('@media (640px <= width < 1200px)');
    expect(containerQueries('sidebar').gte('tablet')).toBe('@container sidebar (width >= 640px)');
    expect(() => breakpoints.gte('sm')).toThrow(RangeError);
    expect(() => containerQueries.only('talbet')).toThrow(RangeError);

    const { container } = render(
      <TonicProvider theme={theme}>
        <Box display={{ _: 'block', tablet: 'flex', sm: 'none' }} />
      </TonicProvider>
    );
    expect(container.firstChild).toHaveStyleRule('display', 'block');
    expect(container.firstChild).toHaveStyleRule('display', 'flex', { media: '(width >= 640px)' });
    expect(container.firstChild).not.toHaveStyleRule('display', 'none', { media: '(width >= 40rem)' });
  });

  it('exposes immutable breakpoint widths across the base theme and color modes', () => {
    const theme = createTheme();
    for (const variant of [theme, theme.toColorMode('light'), theme.toColorMode('dark')]) {
      expect(Reflect.set(variant, 'breakpoints', {})).toBe(false);
      expect(Reflect.set(variant.breakpoints.values, 'md', 1)).toBe(false);
      expect(Reflect.set(variant.breakpoints.keys, 0, 'xl')).toBe(false);
      expect(variant.breakpoints.values.md).toBe(48);
      expect(variant.breakpoints.gte('md')).toBe('@media (width >= 48rem)');
    }
    expect(theme.toColorMode('dark').get('breakpoints.values.md')).toBe(48);
    expect(theme.toColorMode('light').get('breakpoints.values.md')).toBe(48);
    const custom = createTheme(theme, { breakpoints: { values: { xs: 320, md: 1000 }, unit: 'px' } });
    expect(custom.breakpoints.gte('md')).toBe('@media (width >= 1000px)');
    expect(custom.breakpoints.gte('xs')).toBe('@media (width >= 320px)');
    expect(custom.breakpoints.gte(0)).toBe('@media (width >= 0)');
    expect(custom.containerQueries('sidebar').between(0, 'xs')).toBe('@container sidebar (0 <= width < 320px)');
    expect(theme.breakpoints.gte('xs')).toBe('@media (width >= 0rem)');
    expect(theme.breakpoints.gte('md')).toBe('@media (width >= 48rem)');
  });

  it('derives container helpers from each immutable breakpoint snapshot', () => {
    const original = createTheme({ containerQueries: { gte: 'ignored' } });
    const extended = createTheme(original, { breakpoints: { values: { sm: 30, md: 50 }, unit: 'rem' } });
    for (const [theme, min, max] of [[original, 40, 48], [extended, 30, 50]]) {
      for (const variant of [theme, theme.toColorMode('light'), theme.toColorMode('dark')]) {
        expect(Reflect.set(variant.breakpoints.values, 'sm', 1)).toBe(false);
        expect(variant.breakpoints.gte('sm')).toBe(`@media (width >= ${min}rem)`);
        expect(variant.containerQueries.gte('sm')).toBe(`@container (width >= ${min}rem)`);
        expect(variant.containerQueries('sidebar').gte('sm')).toBe(`@container sidebar (width >= ${min}rem)`);
        expect(variant.containerQueries('sidebar').only('sm')).toBe(`@container sidebar (${min}rem <= width < ${max}rem)`);
      }
      expect(Object.keys(theme.cssVariables).filter(key => /^--tonic-(?:breakpoints|containerQueries)/.test(key))).toEqual([]);
      expect(theme.cssVariables['--tonic-space-1x']).toBeDefined();
    }

    const px = createTheme(extended, { breakpoints: { values: { sm: 320 }, unit: 'px' } });
    expect(px.containerQueries('sidebar').between('300px', 'sm')).toBe('@container sidebar (300px <= width < 320px)');
  });

  it('keeps empty breakpoint scales, rejects legacy inputs and excludes breakpoint CSS variables', () => {
    const theme = createTheme({ breakpoints: { values: {} } });
    expect(theme.breakpoints.keys).toEqual([]);
    expect(() => createTheme({ breakpoints: [] })).toThrow(TypeError);
    expect(() => createTheme({}, { breakpoints: null })).toThrow(TypeError);
    expect(Object.keys(theme.cssVariables).some(key => key.startsWith('--tonic-breakpoints'))).toBe(false);
    expect(theme.cssVariables['--tonic-space-1x']).toBeDefined();
  });

  it('uses named responsive props and explicit media rules on a Box', () => {
    const { container } = render(<Box display={{ _: 'block', sm: 'inline', md: 'flex', lg: 'grid', xl: 'inline-block', '2xl': 'none' }} />);
    expect(container.firstChild).toHaveStyleRule('display', 'block');
    const cases = [[40, 'inline'], [48, 'flex'], [64, 'grid'], [80, 'inline-block'], [96, 'none']];
    for (const [width, display] of cases) {
      expect(container.firstChild).toHaveStyleRule('display', display, { media: `(width >= ${width}rem)` });
    }

    function MediaExample() {
      const { breakpoints } = useTheme();
      return <Box sx={{ backgroundColor: 'red', [breakpoints.only('md')]: { backgroundColor: 'blue' } }} />;
    }
    const example = render(<MediaExample />).container.firstChild;
    expect(example).toHaveStyleRule('background-color', 'red');
    expect(example).toHaveStyleRule('background-color', 'blue', {
      media: '(48rem <= width < 64rem)',
    });
  });

  it('should stamp the TONIC_THEME symbol on the returned theme', () => {
    const theme = createTheme();
    expect(theme[TONIC_THEME]).toBe(true);
  });

  it('should merge custom theme options', () => {
    const theme = createTheme();
    const customTheme = createTheme(theme, {
      color: {
        'black:emphasis': 'rgb(0, 0, 0)',
        'white:emphasis': 'rgb(255, 255, 255)',
      },
    });
    expect(theme.color['black:emphasis']).toBe('rgba(0, 0, 0, 1.0)');
    expect(theme.color['white:emphasis']).toBe('rgba(255, 255, 255, 1.0)');
    expect(customTheme.color['black:emphasis']).toBe('rgb(0, 0, 0)');
    expect(customTheme.color['white:emphasis']).toBe('rgb(255, 255, 255)');
  });

  it('should merge additional arguments into the theme', () => {
    const additionalConfig = { components: { Button: { defaultProps: { size: 'large' } } } };
    const theme = createTheme({}, additionalConfig);
    expect(theme.components.Button.defaultProps.size).toBe('large');
  });

  it('should generate CSS variables by default', () => {
    const theme = createTheme();
    expect(theme.cssVariables).toBeDefined();
    expect(theme.cssVariablePrefix).toBe('tonic');
    const cssVariableKeys = Object.keys(theme.cssVariables).filter(x => x.startsWith('--'));
    expect(cssVariableKeys.length).toBeGreaterThan(0);
    expect(cssVariableKeys[0]).toMatch(/^--tonic-/);
  });

  it('should freeze the generated CSS variables to prevent mutation', () => {
    const theme = createTheme();
    expect(Object.isFrozen(theme.cssVariables)).toBe(true);
  });

  it('should generate CSS variables for primitive color variants (main + lightness/darkness)', () => {
    const theme = createTheme();
    const vars = theme.cssVariables;
    // Base alias points to main
    expect(vars['--tonic-color-red-600']).toBe('var(--tonic-color-red-600-main)');
    // Main value is defined
    expect(vars['--tonic-color-red-600-main']).toBe('#dd1128');
    // Lighten variants are generated
    expect(vars['--tonic-color-red-600-lighten-80']).toBe('#e02439');
    expect(vars['--tonic-color-red-600-lighten-160']).toBe('#e2374a');
    // Darken variants are generated
    expect(vars['--tonic-color-red-600-darken-80']).toBe('#cf1025');
    expect(vars['--tonic-color-red-600-darken-160']).toBe('#c20f22');
    // Same for blue
    expect(vars['--tonic-color-blue-600']).toBe('var(--tonic-color-blue-600-main)');
    expect(vars['--tonic-color-blue-600-main']).toBe('#1362fc');
    expect(vars['--tonic-color-blue-600-lighten-80']).toBe('#266ffc');
  });

  it('should apply custom prefix to CSS variables', () => {
    const theme = createTheme({ cssVariables: { prefix: 'custom' } });
    expect(theme.cssVariables).toBeDefined();
    expect(theme.cssVariablePrefix).toBe('custom');
    const cssVariableKeys = Object.keys(theme.cssVariables).filter(x => x.startsWith('--'));
    expect(cssVariableKeys.length).toBeGreaterThan(0);
    expect(cssVariableKeys[0]).toMatch(/^--custom-/);
  });

  it('should allow an empty prefix for CSS variables', () => {
    const theme = createTheme({ cssVariables: { prefix: '' } });
    expect(theme.cssVariables).toBeDefined();
    expect(theme.cssVariablePrefix).toBe('');
    const cssVariableKeys = Object.keys(theme.cssVariables).filter(x => x.startsWith('--'));
    expect(cssVariableKeys.length).toBeGreaterThan(0);
    cssVariableKeys.forEach(key => {
      const isValid = defaultThemeScales.some(scale => key.startsWith(`--${scale}`));
      expect(isValid).toBe(true);
    });
  });

  it('should apply custom `rootSelector` for CSS variables', () => {
    const customRootSelector = ':root[data-color-scheme]';
    const themeOptions = {
      cssVariables: {
        rootSelector: customRootSelector,
      },
    };

    const theme = createTheme(themeOptions);
    expect(theme.rootSelector).toBe(customRootSelector);

    const TestComponent = (props) => (
      <Box backgroundColor="background.low" {...props} />
    );
    render(<TestComponent />, { theme: themeOptions });

    const styleElement = document.querySelector('style[data-emotion="css-global"]');
    expect(styleElement).toMatchSnapshot();
  });
});

it('shares immutable query helpers while allowing a new theme with new widths', () => {
  const theme = createTheme();
  const custom = createTheme(theme, { breakpoints: { values: { md: 900 } } });
  for (const view of [theme, theme.toColorMode('light'), theme.toColorMode('dark')]) {
    for (const key of ['breakpoints', 'containerQueries']) {
      expect(Object.getOwnPropertyDescriptor(view, key)).toEqual({
        value: theme[key], enumerable: true, configurable: false, writable: false,
      });
      expect(Reflect.set(view, key, custom[key])).toBe(false);
    }
    expect(view.breakpoints.gte('md')).toBe('@media (width >= 48rem)');
    expect(view.containerQueries.gte('md')).toBe('@container (width >= 48rem)');
  }
  expect(custom.breakpoints.gte('md')).toBe('@media (width >= 900px)');
  expect(custom.containerQueries.gte('md')).toBe('@container (width >= 900px)');
});
