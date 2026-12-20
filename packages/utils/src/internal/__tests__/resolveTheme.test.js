import { isPlainObject } from '../../assertion';
import { resolveTheme } from '../resolveTheme';

test.each([0, false, '', null])('preserves %j in main references and missing modes', value => {
  const theme = resolveTheme({
    opacity: {
      base: { main: value },
      alias: '{base}',
      dark: { _dark: value },
      light: { _light: value },
      both: { _light: '{dark}', _dark: '{light}' },
    },
  });
  expect(theme.opacity.alias).toBe(value);
  expect(theme.opacity.both).toEqual({ _dark: value, _light: value });
});

test('prefers exact color segments and preserves private and mode keys', () => {
  const refs = new WeakMap();
  const theme = resolveTheme({
    color: {
      action: { fixed: { label: 'navy' } },
      link: { _fixed: { label: 'red' }, fixed: { label: 'blue' } },
      sample: { light: 'white', dark: 'black', _internal: 'hidden' },
      alias: { main: '{actions._fixed.label}' },
    },
    shadow: { label: '1px solid {colors.actions._fixed.label}' },
    size: { fixed: 5 },
  }, refs);
  expect(refs.get(theme.color.alias)).toBe('color.action.fixed.label');
  expect(theme.shadow.label).toBe('1px solid navy');
  const view = theme.toColorMode('light');
  expect(view.get('color._link._fixed.label')).toBe('red');
  expect(view.get('color.actions["_fixed"].label')).toBe('navy');
  expect(view.get('color.sample._light')).toBeUndefined();
  expect(view.get('color.sample._dark')).toBeUndefined();
  expect(view.get('color.sample.internal')).toBeUndefined();
  expect(view.get('size._fixed', 0)).toBe(0);
});

test('resolves both references in a font shorthand', () => {
  const theme = resolveTheme({
    fontSize: { md: '1rem' },
    fontFamily: { base: 'sans-serif' },
    typography: {
      legacy: '{fontSizes.md} {fonts.base}',
      current: '{fontSize.md} {fontFamily.base}',
    },
  });
  expect(theme.typography).toEqual({ legacy: '1rem sans-serif', current: '1rem sans-serif' });
});

const mockTheme = {
  color: {
    red: {
      100: '#ffe4e1',
      500: '#fe4648',
      600: { main: '#dd1128', lighten: { 80: '#e02439', 160: '#e2374a' }, darken: { 80: '#cf1025', 160: '#c20f22' } },
      700: '#a9071b',
    },
    blue: {
      500: '#3182ce',
      600: '#1362fc',
    },
    gray: {
      100: '#f3f4f6',
      400: '#9ca3af',
      600: '#4b5563',
      900: '#111827',
    },
    white: '#ffffff',
    text: {
      primary: {
        _dark: '{gray.100}',
        _light: '{gray.900}',
      },
    },
    border: {
      enabled: {
        _dark: '{gray.600}',
        _light: '{gray.400}',
      },
    },
    highlight: {
      _dark: '{yellow.100}',
      _light: '{yellow.200}',
    },
  },
  yellow: {
    100: '#fef9c3',
    200: '#fed976',
  },
  opacity: {
    '8%': '8%',
    '24%': '24%',
  },
};

describe('resolveTheme', () => {
  it('resolves legacy global references after local keys, preserving canonical main targets', () => {
    const references = new WeakMap();
    const resolved = resolveTheme({
      color: {
        gray: { 100: { main: '#fff' } },
        _shadow: { low: { _dark: '#000', _light: '#eee' } },
        mixed: 'color-mix(in srgb, {colors.gray.100} 20%, transparent)',
      },
      shadow: {
        low: { main: '{low.down}', down: '0 1px {colors._shadow.low._dark}' },
        copy: { main: '{shadows.low[\"down\"]}' },
      },
      local: { colors: { gray: { 100: '#123' } }, text: '{colors.gray.100}' },
      custom: { colors: { label: 'text' } },
      other: { text: '{custom.colors.label}', full: '{colors.gray.100}' },
    }, references);
    expect(resolved.local.text).toBe('#123');
    expect(resolved.other).toEqual({ text: 'text', full: '#fff' });
    expect(resolved.color.mixed).toBe('color-mix(in srgb, #fff 20%, transparent)');
    expect(resolved.shadow.low.main).toBe('0 1px #000');
    expect(resolved.shadow.copy.main).toBe('0 1px #000');
    expect(references.get(resolved.shadow.copy)).toBe('shadow.low.down');
    expect(references.get(resolved.shadow.low)).toBe('shadow.low.down');
    expect(resolved.toColorMode().get('colors.gray.100')).toBe('#fff');
  });

  it('stops at a cycle that mixes canonical and legacy paths', () => {
    const resolved = resolveTheme({ color: { a: '{colors.b}', b: '{color.a}' } });
    expect(resolved.color.a).toBe('{colors.b}');
    expect(resolved.color.b).toBe('{color.a}');
  });

  describe('simple references', () => {
    it('should resolve references within the same domain', () => {
      const result = resolveTheme(mockTheme);
      expect(result.color.border.enabled._dark).toBe('#4b5563');
      expect(result.color.border.enabled._light).toBe('#9ca3af');
    });

    it('should resolve references to nested values', () => {
      const result = resolveTheme(mockTheme);
      expect(result.color.text.primary._dark).toBe('#f3f4f6');
      expect(result.color.text.primary._light).toBe('#111827');
    });
  });

  describe('cross-domain references', () => {
    it('should resolve cross-domain references via global scope', () => {
      const theme = {
        color: {
          gray: { 800: '#393939', 100: '#ffffff' },
        },
        opacity: {
          '8%': '8%',
        },
        text: {
          primary: 'color-mix(in srgb, {color.gray.800} {opacity.8%}, transparent)',
          simple: '{color.gray.800}',
        },
      };
      const result = resolveTheme(theme);
      expect(result.text.primary).toBe('color-mix(in srgb, #393939 8%, transparent)');
      expect(result.text.simple).toBe('#393939');
    });
  });

  describe('main property extraction', () => {
    it('should extract main from a primitive color object', () => {
      const theme = {
        color: {
          red: {
            600: { main: '#dd1128', lighten: { 80: '#e02439' }, darken: { 80: '#cf1025', 160: '#c20f22' } },
          },
          complex: {
            primary: '{red.600}',
            lighten: '{red.600.lighten.80}',
            darken: '{red.600.darken.160}',
          },
        },
      };
      const result = resolveTheme(theme);
      expect(result.color.complex.primary).toBe('#dd1128');
      expect(result.color.complex.lighten).toBe('#e02439');
      expect(result.color.complex.darken).toBe('#c20f22');
    });
  });

  describe('_dark/_light pairs', () => {
    it('should preserve _dark/_light structure and resolve inner references', () => {
      const theme = {
        color: {
          gray: { 100: '#f3f4f6', 800: '#393939' },
        },
        opacity: {
          '8%': '8%',
        },
        text: {
          adaptive: {
            _dark: 'color-mix(in srgb, {color.gray.100} {opacity.8%}, transparent)',
            _light: 'color-mix(in srgb, {color.gray.800} {opacity.8%}, transparent)',
          },
        },
      };
      const result = resolveTheme(theme);
      expect(result.text.adaptive).toEqual({
        _dark: 'color-mix(in srgb, #f3f4f6 8%, transparent)',
        _light: 'color-mix(in srgb, #393939 8%, transparent)',
      });
    });
  });

  describe('invalid and edge cases', () => {
    it('should return unresolvable references as-is', () => {
      const theme = {
        color: {
          invalid: {
            notFound: '{nonexistent.color}',
            invalidPath: '{red.999}',
            malformed: '{red.500',
            empty: '{}',
          },
        },
      };
      const result = resolveTheme(theme);
      expect(result.color.invalid.notFound).toBe('{nonexistent.color}');
      expect(result.color.invalid.invalidPath).toBe('{red.999}');
      expect(result.color.invalid.malformed).toBe('{red.500');
      expect(result.color.invalid.empty).toBe('{}');
    });

    it('should handle empty and null values', () => {
      const theme = {
        color: {
          edge: {
            nullValue: null,
            undefinedValue: undefined,
            emptyString: '',
            zeroValue: 0,
            falseValue: false,
          },
        },
      };
      const result = resolveTheme(theme);
      expect(result.color.edge.nullValue).toBe(null);
      expect(result.color.edge.undefinedValue).toBe(undefined);
      expect(result.color.edge.emptyString).toBe('');
      expect(result.color.edge.zeroValue).toBe(0);
      expect(result.color.edge.falseValue).toBe(false);
    });
  });

  describe('polynomial regex / ReDoS resilience', () => {
    // Regression coverage for the token-matching regex used for inline references
    // (e.g. `color-mix(in srgb, {color.red.600} 24%, transparent)`). The character
    // class previously included `{`, letting the regex backtrack over overlapping
    // ranges on malformed input with many unclosed braces (flagged by CodeQL as a
    // polynomial/quadratic-time regex on strings starting with '{{').
    it('should not hang on a long run of unclosed braces', () => {
      const malicious = '{'.repeat(50000);
      const theme = { text: { value: malicious } };

      const start = Date.now();
      const result = resolveTheme(theme);
      const elapsed = Date.now() - start;

      expect(result.text.value).toBe(malicious);
      expect(elapsed).toBeLessThan(1000);
    });

    it('should not hang on many repeated "{{" pairs with no closing brace', () => {
      const malicious = '{{'.repeat(30000);
      const theme = { text: { value: malicious } };

      const start = Date.now();
      const result = resolveTheme(theme);
      const elapsed = Date.now() - start;

      expect(result.text.value).toBe(malicious);
      expect(elapsed).toBeLessThan(1000);
    });

    it('should leave malformed nested braces unresolved when the inner path does not exist', () => {
      const theme = { text: { nested: '{{unknown}}' } };
      const result = resolveTheme(theme);
      expect(result.text.nested).toBe('{{unknown}}');
    });

    it.each([
      ['{{foo}}', '{{foo}}'],
      ['{{foo}} {foo}', '{{foo}} red'],
      ['{foo} {bar} {foo}', 'red blue red'],
      ['{foo}{foo} {{foo}}', 'redred {{foo}}'],
      ['{unknown} {} {price}', '{unknown} {} $&'],
    ])('replaces only valid occurrences in %s', (input, expected) => {
      const result = resolveTheme({ foo: 'red', bar: 'blue', price: '$&', text: { input } });
      expect(result.text.input).toBe(expected);
    });

    it('should still resolve legitimate multi-token inline references (color-mix syntax)', () => {
      const theme = {
        color: { red: '#ff0000', blue: '#0000ff' },
        text: { combo: 'linear-gradient({color.red}, {color.blue})' },
      };
      const result = resolveTheme(theme);
      expect(result.text.combo).toBe('linear-gradient(#ff0000, #0000ff)');
    });
  });
});

describe('resolveTheme — toColorMode and get', () => {
  describe('immutability', () => {
    it('should not modify the original theme object', () => {
      const original = JSON.parse(JSON.stringify(mockTheme));
      resolveTheme(mockTheme);
      expect(mockTheme).toEqual(original);
    });
  });

  describe('primitive values', () => {
    it('should preserve non-reference values unchanged', () => {
      const result = resolveTheme(mockTheme);
      expect(result.color.red[500]).toBe('#fe4648');
      expect(result.color.blue[500]).toBe('#3182ce');
      expect(result.color.white).toBe('#ffffff');
      expect(result.opacity['8%']).toBe('8%');
    });
  });

  describe('opacity token resolution', () => {
    it('should resolve opacity token references in color-mix syntax', () => {
      const theme = {
        color: {
          gray: { 800: '#393939', 100: '#ffffff' },
        },
        opacity: { '8%': '8%', '12%': '12%' },
        text: {
          primary: 'color-mix(in srgb, {color.gray.800} {opacity.8%}, transparent)',
          secondary: 'color-mix(in srgb, {color.gray.100} {opacity.12%}, transparent)',
          simple: '{color.gray.800}',
        },
      };
      const result = resolveTheme(theme);
      expect(result.text.primary).toBe('color-mix(in srgb, #393939 8%, transparent)');
      expect(result.text.secondary).toBe('color-mix(in srgb, #ffffff 12%, transparent)');
      expect(result.text.simple).toBe('#393939');
    });

    it('should handle unresolvable opacity token references gracefully', () => {
      const theme = {
        color: { gray: { 800: '#393939' } },
        text: {
          invalid: 'color-mix(in srgb, {color.nonexistent} {opacity.missing%}, transparent)',
          partial: 'color-mix(in srgb, {color.gray.800} {opacity.missing%}, transparent)',
        },
      };
      const result = resolveTheme(theme);
      expect(result.text.invalid).toBe('color-mix(in srgb, {color.nonexistent} {opacity.missing%}, transparent)');
      expect(result.text.partial).toBe('color-mix(in srgb, #393939 {opacity.missing%}, transparent)');
    });
  });

  describe('toColorMode()', () => {
    it('should resolve _dark tokens in dark mode', () => {
      const theme = resolveTheme(mockTheme);
      const dark = theme.toColorMode('dark');
      expect(dark.color.text.primary).toBe('#f3f4f6');
      expect(dark.color.border.enabled).toBe('#4b5563');
    });

    it('should resolve _light tokens in light mode', () => {
      const theme = resolveTheme(mockTheme);
      const light = theme.toColorMode('light');
      expect(light.color.text.primary).toBe('#111827');
      expect(light.color.border.enabled).toBe('#9ca3af');
    });

    it('should default to light mode', () => {
      const theme = resolveTheme(mockTheme);
      expect(theme.toColorMode()).toBe(theme.toColorMode('light'));
    });

    it('should not recurse into non-plain objects with circular references', () => {
      // A theme may carry non-plain objects such as a React ref pointing at a DOM
      // node (e.g. `containerRef` in a component's defaultProps). DOM nodes are not
      // plain objects and hold circular references; descending into them would
      // overflow the stack.
      class FakeNode {
        constructor() {
          this.tagName = 'DIV';
          this.parentNode = this; // circular reference, like a real DOM node
        }
      }
      const node = new FakeNode();
      const ref = { current: node };
      const themeWithRef = {
        ...mockTheme,
        components: { Modal: { defaultProps: { portalProps: { containerRef: ref } } } },
      };

      const theme = resolveTheme(themeWithRef);
      const light = theme.toColorMode('light');
      // The DOM node is not recursed into; it is preserved by identity.
      expect(light.components.Modal.defaultProps.portalProps.containerRef.current).toBe(node);
    });

    it('should return the same cached object on repeated calls', () => {
      const theme = resolveTheme(mockTheme);
      expect(theme.toColorMode('dark')).toBe(theme.toColorMode('dark'));
      expect(theme.toColorMode('light')).toBe(theme.toColorMode('light'));
    });

    it('should be enumerable so it survives theme spreading', () => {
      const theme = resolveTheme(mockTheme);
      expect(Object.keys(theme)).toContain('toColorMode');
    });

    it('should expose properties attached to the base theme after resolveTheme returns', () => {
      // createTheme() attaches cssVariables/cssVariablePrefix/rootSelector to the resolved theme
      // *after* resolveTheme builds the color mode variants. The variants must still surface them.
      const theme = resolveTheme(mockTheme);
      const cssVariables = { '--tonic-color-red-500': '#fe4648' };
      Object.defineProperty(theme, 'cssVariables', { value: cssVariables, enumerable: true });

      expect(theme.toColorMode('light').cssVariables).toBe(cssVariables);
      expect(theme.toColorMode('dark').cssVariables).toBe(cssVariables);
    });

    it('should let own resolved tokens shadow the base theme', () => {
      const theme = resolveTheme(mockTheme);
      // color is an own property of the variant; delegation must not override it.
      expect(theme.toColorMode('light').color.text.primary).toBe('#111827');
    });

    it('should keep the variant a plain object so isPlainObject-gated code still works', () => {
      // A prototype link would fail this; the Proxy delegation must not.
      const variant = resolveTheme(mockTheme).toColorMode('light');
      expect(isPlainObject(variant)).toBe(true);
      expect(variant.get('color.red.500')).toBe('#fe4648');
    });
  });

  describe('get()', () => {
    it.each([0, false, '', null])('unwraps a falsy main value: %j', main => {
      const theme = resolveTheme({ size: { compact: { main } } }).toColorMode('light');
      expect(theme.get('size.compact', 'fallback')).toBe(main);
      expect(theme.get('sizes.compact', 'fallback')).toBe(main);
    });

    it('should retrieve a value by dot-separated path', () => {
      const theme = resolveTheme(mockTheme).toColorMode('light');
      expect(theme.get('color.red.500')).toBe('#fe4648');
      expect(theme.get('color.white')).toBe('#ffffff');
    });

    it('should extract main from a primitive color object', () => {
      const theme = resolveTheme(mockTheme).toColorMode('light');
      expect(theme.get('color.red.600')).toBe('#dd1128');
    });

    it('should return defaultValue when path is not found', () => {
      const theme = resolveTheme(mockTheme).toColorMode('light');
      expect(theme.get('color.nonexistent', 'fallback')).toBe('fallback');
    });

    it('should not be enumerable', () => {
      const theme = resolveTheme(mockTheme).toColorMode('light');
      expect(Object.keys(theme)).not.toContain('get');
    });
  });
});
