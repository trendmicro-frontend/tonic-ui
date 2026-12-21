import createTheme from '../createTheme';
import v2Colors from '../v2/colors';

describe('v3 theme (default)', () => {
  describe('unit conversion', () => {
    test('absolute length units: px', () => {
      const theme = createTheme('px');

      // Verify px units are used
      expect(theme.space['1x']).toBe('4px');
      expect(theme.fontSize.md).toBe('16px');
      expect(theme.radius.sm).toBe('4px');
    });

    test('relative length units: rem', () => {
      const theme = createTheme('rem');

      // Verify rem units are used
      expect(theme.space['1x']).toBe('.25rem');
      expect(theme.fontSize.md).toBe('1rem');
      expect(theme.radius.sm).toBe('0.25rem');
    });

    test('should default to rem units when no unit specified', () => {
      const theme = createTheme();

      // Verify rem units are used as default
      expect(theme.space['1x']).toBe('.25rem');
      expect(theme.fontSize.md).toBe('1rem');
      expect(theme.radius.sm).toBe('0.25rem');
    });
  });

  test.each(['px', 'rem'])('retains the flat v2 palette and deprecated circle radius alongside v3 tokens in %s', (unit) => {
    const theme = createTheme(unit);
    const flatColors = { ...v2Colors };
    delete flatColors.transparent;
    delete flatColors.current;
    expect(Object.fromEntries(Object.entries(theme.color).filter(([key]) => key.includes(':')))).toEqual(flatColors);
    expect(theme.color.transparent).toBe('transparent');
    expect(theme.color.current).toBe('currentColor');
    expect(theme.radius.circle).toBe('50%');
    expect(theme.radius.circular).toBe(unit === 'px' ? '9999px' : '624.9375rem');
    expect(theme.radius.none).toBe(0);
    expect(theme.shadow).not.toHaveProperty('none');
    expect(theme.color.red[600].main).toBe('#dd1128');
    expect(theme.color.text.primary._dark).toContain('{color.gray.100}');
    expect(theme.size['1q']).toBe(unit === 'px' ? '1px' : '.0625rem');
    expect(theme.radius.md).toBe(unit === 'px' ? '6px' : '0.375rem');
  });

  describe('v3 primitive tokens', () => {
    test('should include primitive colors - all color families with numeric shades', () => {
      const { color } = createTheme('rem');

      // Special values
      expect(color.transparent).toBe('transparent');
      expect(color.current).toBe('currentColor');

      // Red family (100-1000 + lighten/darken variants)
      expect(color.red).toMatchObject({
        100: '#ffe4e1',
        200: '#fed2cd',
        300: '#feaea7',
        400: '#ff847d',
        500: '#fe4648',
        550: '#e32631',
        600: { main: '#dd1128', lighten: { 80: '#e02439' }, darken: { 80: '#cf1025' } },
        650: { main: '#c70721' },
        700: { main: '#a9071b' },
        800: '#790410',
        900: '#530309',
        1000: '#340204'
      });

      // Magenta family
      expect(color.magenta).toMatchObject({
        100: '#fde3eb',
        500: '#fe3b8f',
        1000: '#310417'
      });

      // Blue family
      expect(color.blue).toMatchObject({
        100: '#e2ecfd',
        500: '#4c88fc',
        600: { main: '#1362fc', lighten: { 80: '#266ffc' } },
        650: { darken: { 80: '#014bd4' } },
        1000: '#001141'
      });

      // Green family
      expect(color.green).toMatchObject({
        100: '#d4f8d8',
        500: '#1fa246',
        1000: '#051a09'
      });

      // Purple family
      expect(color.purple).toMatchObject({
        100: '#ece8fe',
        600: { main: '#883ff9' },
        1000: '#200147'
      });

      // Gray family
      expect(color.gray).toMatchObject({
        100: '#ffffff',
        500: '#8c8c8c',
        1000: '#000000'
      });
      expect(color.gray[700]).toMatchObject({ main: '#525252', lighten: { 80: '#606060' } });
      expect(color.gray[800]).toMatchObject({ main: '#393939', darken: { 80: '#343434' } });

      // White/Black families
      expect(color.white).toMatchObject({
        100: '#ffffff',
        300: '#f2f2f2',
        600: '#dedede'
      });
      expect(color.black).toMatchObject({
        100: '#2e2e2e',
        400: '#121212',
        600: '#000000'
      });

      // Orange, Yellow, Teal, Cyan families exist
      expect(color.orange).toBeDefined();
      expect(color.yellow).toBeDefined();
      expect(color.teal).toBeDefined();
      expect(color.cyan).toBeDefined();
    });

    test('should include primitive space tokens', () => {
      const { space } = createTheme('rem');

      // Primitive space tokens use q/h/x notation
      expect(space).toMatchObject({
        '1x': '.25rem', // primitive
        '2x': '.5rem', // primitive
        '4x': '1rem', // primitive
        '8x': '2rem', // primitive
      });
    });

    test('should include primitive radius tokens - all sizes', () => {
      const { radius } = createTheme('px');

      expect(radius).toMatchObject({
        xs: '2px',
        sm: '4px',
        md: '6px',
        lg: '8px',
      });
    });

    test('should include primitive fonts - base, mono', () => {
      const { fontFamily } = createTheme('rem');

      expect(fontFamily).toEqual({
        base: 'Inter, -apple-system, BlinkMacSystemFont, "Helvetica Neue", Helvetica, Arial, sans-serif',
        mono: '"DM Mono", "SFMono-Medium", "SF Mono", Menlo, Consolas, Courier, monospace',
      });
    });

    test('should include primitive fontSize - named sizes', () => {
      const { fontSize } = createTheme('px');

      expect(fontSize).toEqual({
        xs: '12px',
        sm: '14px',
        md: '16px',
        lg: '18px',
        xl: '20px',
        '2xl': '24px',
        '3xl': '28px',
        '4xl': '32px',
      });
    });

    test('should include primitive fontWeight - flat structure', () => {
      const { fontWeight } = createTheme('rem');

      expect(fontWeight).toEqual({
        thin: 100,
        extralight: 200,
        light: 300,
        normal: 400,
        medium: 500,
        semibold: 600,
        bold: 700,
        extrabold: 800,
        black: 900,
      });
    });

    test('should include primitive lineHeight - named size', () => {
      const { lineHeight } = createTheme('rem');

      expect(lineHeight).toEqual({
        normal: 'normal',
        base: '1.5',
        xs: '1.125rem',
        sm: '1.25rem',
        md: '1.375rem',
        lg: '1.5rem',
        xl: '1.75rem',
        '2xl': '2rem',
        '3xl': '2.25rem',
        '4xl': '2.5rem',
      });
    });

    test.each(['px', 'rem'])('resolves every size and spacing step through 32x in %s', (unit) => {
      const { size, space } = createTheme(unit);
      for (let step = 1; step <= 32; step++) {
        const expected = unit === 'px' ? `${step * 4}px` : `${step / 4}rem`.replace(/^0/, '');
        expect(size[`${step}x`]).toBe(expected);
        expect(space[`${step}x`]).toBe(expected);
      }
    });

    test.each(['px', 'rem'])('resolves widths for solid borders and outlines in %s themes', (unit) => {
      const { border, outline, borderWidth, outlineWidth, size, space } = createTheme(unit);
      const widths = [1, 1.5, 2, 3, 4, 5, 6, 7, 8, 9, 10];
      const aliases = { thinnest: 1, thinner: 1.5, thin: 2, thick: 3, thicker: 4, thickest: 5 };
      const expected = {};
      for (const width of widths) {
        const key = width === 1.5 ? width : `${width}q`;
        expect(border[width]).toEqual({ borderStyle: 'solid', borderWidth: key });
        expected[width] = unit === 'px' ? `${width}px` : `${width / 16}rem`.slice(1);
        expect(size[`${width}q`]).toBe(width === 1.5 ? undefined : expected[width]);
        expect(outline[width]).toEqual({ outlineStyle: 'solid', outlineWidth: key });
      }
      for (const [name, width] of Object.entries(aliases)) {
        expected[name] = expected[width];
      }
      expect(borderWidth).toEqual(expected);
      expect(outlineWidth).toEqual(expected);
      expect(space['1.5q']).toBeUndefined();
    });

    test.each(['px', 'rem'])('keeps viewport widths in rem with %s tokens and freezes the snapshot', (unit) => {
      const theme = createTheme(unit);
      const { breakpoints } = theme;

      expect(breakpoints.values).toEqual({ xs: 0, sm: 40, md: 48, lg: 64, xl: 80, '2xl': 96 });
      expect(breakpoints.keys).toEqual(['xs', 'sm', 'md', 'lg', 'xl', '2xl']);
      expect(breakpoints.unit).toBe('rem');
      expect(breakpoints[0]).toBeUndefined();
      expect(breakpoints.sm).toBeUndefined();
      expect(breakpoints.gte('xs')).toBe('@media (width >= 0rem)');
      expect(Reflect.set(theme, 'breakpoints', {})).toBe(false);
      expect(Reflect.set(breakpoints.values, 'md', 1)).toBe(false);
      expect(Reflect.set(breakpoints.keys, 0, 'xl')).toBe(false);
      expect(breakpoints.gte('md')).toBe('@media (width >= 48rem)');
      expect(theme.containerQueries.gte('sm')).toBe('@container (width >= 40rem)');
    });

    test('should include primitive zIndex - all layers', () => {
      const { zIndex } = createTheme('rem');

      expect(zIndex).toEqual({
        hide: -1,
        auto: 'auto',
        base: 0,
        dropdown: 1000,
        sticky: 1100,
        fixed: 1200,
        overlay: 1300,
        drawer: 1400,
        modal: 1500,
        popover: 1600,
        toast: 1700,
        tooltip: 1800
      });
    });
  });

  describe('v3 semantic tokens', () => {
    test('should include semantic color categories - all categories without _ prefix', () => {
      const { color } = createTheme('rem');

      const categories = [
        'action', 'background', 'border', 'error', 'foreground', 'info', 'link',
        'minorWarning', 'neutral', 'overlay', 'promotion', 'riskLevel', 'severity',
        'shadow', 'success', 'text', 'warning',
      ];
      for (const category of categories) {
        expect(color[category]).toEqual(expect.any(Object));
      }

      for (const category of [color.action, color.background, color.border, color.link, color.text]) {
        expect(category).toHaveProperty('fixed');
        expect(category).toHaveProperty('inverse');
      }
      expect(color.overlay).toHaveProperty('fixed');

      expect(color).toHaveProperty('chart');
      expect(color).toHaveProperty('component');
      expect(color).not.toHaveProperty('_component');
      expect(color.border.primary).toBeDefined();
      expect(color.border.interactive.primary.enabled).toBeDefined();
      expect(color).toHaveProperty('highlight');
    });
    test('should include semantic shadows - elevation-first with directions and main alias', () => {
      const { shadow } = createTheme('rem');

      // All shadow elevations
      expect(shadow).toHaveProperty('low');
      expect(shadow).toHaveProperty('medium');
      expect(shadow).toHaveProperty('high');

      // Low shadow - all directions
      expect(shadow.low.down).toHaveProperty('_dark');
      expect(shadow.low.down).toHaveProperty('_light');
      expect(shadow.low.down._dark).toContain('0px 4px 8px');
      expect(shadow.low.down._light).toContain('0px 4px 8px');

      expect(shadow.low.up._dark).toContain('0px -4px 8px');
      expect(shadow.low.left._dark).toContain('-4px 0px 8px');
      expect(shadow.low.right._dark).toContain('4px 0px 8px');

      // main is a reference alias for down (resolved by resolveReferenceTokens)
      expect(shadow.low.main).toBe('{low.down}');

      // Medium shadow - all directions
      expect(shadow.medium.down._dark).toContain('0px 8px 16px');
      expect(shadow.medium.down._light).toContain('0px 8px 16px');
      expect(shadow.medium.up._dark).toContain('0px -8px 16px');
      expect(shadow.medium.left._dark).toContain('-8px 0px 16px');
      expect(shadow.medium.right._dark).toContain('8px 0px 16px');

      expect(shadow.medium.main).toBe('{medium.down}');

      // High shadow - all directions
      expect(shadow.high.down._dark).toContain('0px 10px 24px');
      expect(shadow.high.down._light).toContain('0px 10px 24px');
      expect(shadow.high.up._dark).toContain('0px -10px 24px');
      expect(shadow.high.left._dark).toContain('-10px 0px 24px');
      expect(shadow.high.right._dark).toContain('10px 0px 24px');

      expect(shadow.high.main).toBe('{high.down}');
    });
  });

  describe('token merging and priority', () => {
    test('should not include semantic border (not merged in current implementation)', () => {
      const { border } = createTheme('px');

      // Only primitive border (semantic border not merged)
      expect(border).toHaveProperty('1');

      // Should NOT have semantic border names
      expect(border).not.toHaveProperty('thin');
      expect(border).not.toHaveProperty('thick');
      expect(border).not.toHaveProperty('thickest');
    });
  });
});
