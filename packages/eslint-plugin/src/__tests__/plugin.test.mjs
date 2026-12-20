import { Linter } from 'eslint';
import plugin from '../index.mjs';

const lint = (code, ...configs) => {
  const linter = new Linter();

  return linter.verify(code, [
    {
      languageOptions: {
        parserOptions: {
          ecmaFeatures: {
            jsx: true,
          },
        },
      },
    },
    ...configs,
  ]);
};

describe('plugin', () => {
  it('exposes the styling rules', () => {
    expect(Object.keys(plugin.rules).sort()).toEqual([
      'multiline-sx-array',
      'no-deprecated-theme-keys',
      'no-flat-style-props',
      'no-inline-style',
      'no-raw-html-elements',
      'no-responsive-style-arrays',
      'no-spread-compose-sx',
    ]);
  });

  it('names itself for ESLint diagnostics', () => {
    expect(plugin.meta.name).toBe('@tonic-ui/eslint-plugin');
  });

  it('documents every rule', () => {
    for (const rule of Object.values(plugin.rules)) {
      expect(rule.meta.docs.description).toEqual(expect.any(String));
      expect(Object.keys(rule.meta.messages).length).toBeGreaterThan(0);
      expect(rule.meta.schema).toEqual([]);
    }
  });

  describe('configs.recommended', () => {
    it('registers the plugin under the @tonic-ui namespace', () => {
      expect(plugin.configs.recommended.plugins['@tonic-ui']).toBe(plugin);
    });

    const recommended = plugin.configs.recommended;

    it('warns with the full migration path for each deprecated token', () => {
      const messages = lint(`
        import { Box, createTheme } from '@tonic-ui/react';
        theme.get('colors._component.keyboardFocused.outerFocusRing');
        theme.get('fontSizes.md');
        theme.colors.xxx;
        theme.get('colors.xxx');
        const focus = '_component.keyboardFocused.outerFocusRing';
        theme.token.color('border._primary.selected');
        const { zIndices } = theme;
        theme.radii.md;
        createTheme({ fonts: {}, color: { brand: '{color.border.decorative.secondary}' } });
        <Box sx={{ borderColor: 'border.decorative.tertiary', _hover: { color: 'neutral._onOverlay.text' } }} />;
        const css = 'var(--tonic-colors-_component-keyboardFocused-outerFocusRing-dark)';
      `, recommended);
      expect(messages.map(m => m.message)).toEqual([
        ["theme.get('colors._component.keyboardFocused.outerFocusRing')", "theme.get('color.component.keyboardFocused.outerFocusRing')"],
        ["theme.get('fontSizes.md')", "theme.get('fontSize.md')"],
        ['theme.colors.xxx', 'theme.color.xxx'],
        ["theme.get('colors.xxx')", "theme.get('color.xxx')"],
        ['_component.keyboardFocused.outerFocusRing', 'component.keyboardFocused.outerFocusRing'],
        ["theme.token.color('border._primary.selected')", "theme.token.color('border.interactive.primary.selected')"],
        ['zIndices', 'zIndex'],
        ['theme.radii.md', 'theme.radius.md'],
        ['fonts', 'fontFamily'],
        ['color.border.decorative.secondary', 'color.border.secondary'],
        ['border.decorative.tertiary', 'border.tertiary'],
        ['neutral._onOverlay.text', 'neutral.onOverlay.text'],
        ['--tonic-colors-_component-keyboardFocused-outerFocusRing-dark', '--tonic-color-component-keyboardFocused-outerFocusRing-dark'],
      ].map(([old, next]) => `Deprecated theme key "${old}". Use "${next}" instead.`));
      expect(messages.every(m => m.severity === 1)).toBe(true);
    });

    it('preserves empty and escaped keys when migrating the scale', () => {
      const paths = ['sizes..width', 'sizes.', 'sizes[].width', 'sizes["x\\"y"]'];
      const messages = lint(paths.map(path => `theme.get(${JSON.stringify(path)});`).join('\n'), recommended);
      expect(messages.map(message => message.message)).toEqual(paths.map(path =>
        expect.stringContaining(`theme.get(${JSON.stringify(path.replace('sizes', 'size'))})`)));
    });
    it('migrates mixed bracket paths without splitting quoted keys or decimal indices', () => {
      const messages = lint(`
        import { Box } from '@tonic-ui/react';
        theme.get('colors["border"]._primary["selected"]', 'red');
        theme.get('fontSizes["compact.md"]');
        theme.get('sizes[-1.5]');
        theme.get("sizes[\\"brand.md\\"]");
        theme.get('color["border._primary.selected"]');
        theme.token.color("neutral['_onOverlay'].text");
        <Box sx={{ color: 'border["decorative"].secondary' }} />;
      `, recommended);
      expect(messages.map(m => m.message)).toEqual([
        expect.stringContaining("Use \"theme.get('color.border.interactive.primary.selected', 'red')\""),
        expect.stringContaining("Use \"theme.get('fontSize[\"compact.md\"]')\""),
        expect.stringContaining("Use \"theme.get('size[-1.5]')\""),
        expect.stringContaining('Use "theme.get("size[\\"brand.md\\"]")"'),
        expect.stringContaining('Use "theme.token.color("neutral.onOverlay.text")"'),
        expect.stringContaining('Use "border.secondary"'),
      ]);
    });

    it('reports each deprecated override once across modes but checks both references', () => {
      const messages = lint(`
        import { createTheme } from '@tonic-ui/react';
        createTheme({ color: { border: { _primary: {
          selected: { _dark: '{colors["text"].primary}', _light: '{colors.text.secondary}' },
          enabled: { _light: 'blue', _dark: 'red' },
        } } } });
        createTheme({ color: { border: { _primary: { selected: { _dark: 'red' } } } } });
      `, recommended);
      expect(messages.map(m => m.message)).toEqual([
        expect.stringContaining('Use "color.border.interactive.primary.selected"'),
        expect.stringContaining('Use "color["text"].primary"'),
        expect.stringContaining('Use "color.text.secondary"'),
        expect.stringContaining('Use "color.border.interactive.primary.enabled"'),
        expect.stringContaining('Use "color.border.interactive.primary.selected"'),
      ]);
    });

    it('preserves fallback arguments and recognizes a renamed theme binding', () => {
      const code = `import { useTheme } from '@tonic-ui/react'; const t = useTheme(); t.get('colors.text.primary', 'red');`;
      expect(lint(code, recommended)[0].message).toContain("t.get('color.text.primary', 'red')");
    });

    it('checks nested destructuring without treating control states as decorative colors', () => {
      const messages = lint(`
        const { _component } = theme.color;
        const { color: { _component: components, border: { _primary: { selected } } } } = theme;
        const { enabled } = theme.color.border.primary;
        const { color: { border: { primary: { focused } } } } = theme;
      `, recommended);
      expect(messages.map(m => m.message)).toEqual([
        'Avoid destructuring "color._component". Use theme.get(\'color.component\') instead.',
        'Avoid destructuring "color._component". Use theme.get(\'color.component\') instead.',
        'Avoid destructuring "color.border._primary.selected". Use theme.get(\'color.border.interactive.primary.selected\') instead.',
        'Avoid destructuring "color.border.primary.enabled". Use theme.get(\'color.border.interactive.primary.enabled\') instead.',
        'Avoid destructuring "color.border.primary.focused". Use theme.get(\'color.border.interactive.primary.focused\') instead.',
      ]);
    });

    it('keeps decorative reads and does not suggest get on a raw theme', () => {
      const messages = lint(`
        import { createTheme } from '@tonic-ui/react';
        const raw = createTheme();
        const { enabled } = raw.color.border.interactive.primary;
        const { _component } = raw.color;
        theme.get('color.border.primary');
        theme.get('color.border.fixed.dark.primary');
        theme.get('color.border.primary.selected');
      `, recommended);
      expect(messages.map(m => m.message)).toEqual([
        'Deprecated theme key "color._component". Use "color.component" instead.',
        "Deprecated theme key \"theme.get('color.border.primary.selected')\". Use \"theme.get('color.border.interactive.primary.selected')\" instead.",
      ]);
    });

    it('does not guess a shade or silently change an ellipse', () => {
      const code = `import { Box } from '@tonic-ui/react'; <Box sx={{ color: 'red:70', borderRadius: 'circle' }} />;`;
      expect(lint(code, recommended).map(m => m.messageId)).toEqual(['legacy', 'circle']);
    });

    it('leaves canonical paths, modes, unrelated objects and pseudo props alone', () => {
      expect(lint(`
        import { Box } from '@tonic-ui/react';
        cache.get('colors.red');
        theme.get('color.border.interactive.primary.selected');
        const enabled = theme.get('color.border.interactive.primary.enabled');
        theme.get('color._custom');
        theme.get('color.text.primary._dark');
        theme.get('color.text.primary._light');
        <Box sx={{ _hover: { color: 'component.keyboardFocused.outerFocusRing' } }} />;
      `, recommended)).toEqual([]);
    });

    it('reports styling migration and runtime mistakes as errors', () => {
      const code = `
        import { Box } from '@tonic-ui/react';
        import { composeSx } from '@tonic-ui/utils/internal';
        <Box p="4x" />;
        <Box sx={{ width: [100, 200] }} />;
        <Box {...composeSx(base, override)} />;
      `;
      expect(lint(code, recommended).map(({ ruleId, severity }) => [ruleId, severity])).toEqual([
        ['@tonic-ui/no-flat-style-props', 2],
        ['@tonic-ui/no-responsive-style-arrays', 2],
        ['@tonic-ui/no-spread-compose-sx', 2],
      ]);
    });

    it('accepts Tonic UI component props and flat breakpoint maps', () => {
      expect(lint(`
        import { Grid, Scrollbar } from '@tonic-ui/react';
        <Grid gap={{ sm: '4x' }} sx={[base, override]} />;
        <Scrollbar width={100} overflow="auto" />;
      `, recommended)).toEqual([]);
    });

    it('keeps inline styles and native elements independently opt-in', () => {
      const code = '<div style={{ padding: 16 }} />';
      expect(lint(code, recommended)).toEqual([]);
      expect(lint(code, recommended, plugin.configs['inline-style']).map(({ ruleId }) => ruleId))
        .toEqual(['@tonic-ui/no-inline-style']);
      expect(lint(code, recommended, plugin.configs['raw-html']).map(({ ruleId }) => ruleId))
        .toEqual(['@tonic-ui/no-raw-html-elements']);
    });

    it('separates runtime validation from sx-first preference', () => {
      const code = `import { Box } from '@tonic-ui/react'; <Box p="4x" sx={{ width: [100, 200] }} />;`;
      expect(lint(code, plugin.configs['runtime-safety']).map(({ ruleId }) => ruleId))
        .toEqual(['@tonic-ui/no-responsive-style-arrays']);
    });
  });

  it('reports multiline sx formatting as a warning only with the formatting preset', () => {
    const code = `import { Box } from '@tonic-ui/react'; <Box sx={[base,
      override]} />;`;
    const runtimeSafety = plugin.configs['runtime-safety'];
    expect(lint(code, runtimeSafety)).toEqual([]);
    expect(lint(code, runtimeSafety, plugin.configs['sx-formatting']).map(({ ruleId, severity }) => [ruleId, severity]))
      .toEqual([['@tonic-ui/multiline-sx-array', 1]]);
  });
});
