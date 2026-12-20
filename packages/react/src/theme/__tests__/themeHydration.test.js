import { render } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server.node';
import { ThemeProvider, createTheme, useTheme } from '..';

it.each([null, undefined, false, true, '', 0])('only binds CSS aliases to emitted values (%p)', value => {
  const theme = createTheme({
    cssVariables: { prefix: 'app' },
    color: {
      probe: value,
      alias: { main: '{probe}' },
      direct: { main: value },
      ink: { main: '{pair}' },
      pair: { _light: value, _dark: 'red' },
    },
  });
  const variables = theme.cssVariables;
  expect(theme.toColorMode('light').get('color.probe')).toBe(value);
  expect(variables['--app-color-probe']).toBe(value === 0 ? 0 : undefined);
  expect(variables['--app-color-alias-main']).toBe(value === 0 ? 'var(--app-color-probe)' : undefined);
  expect(variables['--app-color-direct']).toBe(value === 0 ? 'var(--app-color-direct-main)' : undefined);
  expect(variables['--app-color-pair-light']).toBe(value === 0 ? 0 : undefined);
  expect(variables['--app-color-ink']).toBe(value === 0 ? 'var(--app-color-ink-main)' : undefined);
  const html = renderToString(
    <ThemeProvider theme={theme} useCSSVariables>
      <Sample mode="dark" />
    </ThemeProvider>
  );
  expect(html).toContain(value === 0 ? 'data-ink="var(--app-color-pair-dark)"' : 'data-ink="red"');
});

it('omits unresolved interpolations without changing JS reads or literal CSS text', () => {
  const theme = createTheme({
    cssVariables: { prefix: 'app' },
    shadow: {
      partial: { main: 'solid {missing}' },
      quoted: '"{literal}"',
      escaped: '{{literal}}',
    },
  });
  expect(theme.toColorMode('light').get('shadow.partial')).toBe('solid {missing}');
  expect(theme.cssVariables['--app-shadow-partial-main']).toBeUndefined();
  expect(theme.cssVariables['--app-shadow-partial']).toBeUndefined();
  expect(theme.cssVariables['--app-shadow-quoted']).toBe('"{literal}"');
  expect(theme.cssVariables['--app-shadow-escaped']).toBe('{{literal}}');
});

const Sample = ({ mode }) => {
  const theme = useTheme({ colorMode: mode });
  return <span data-ink={theme.token.color('ink').css()}>{theme.get('shadow.card')}</span>;
};

describe.each([true, false])('theme hydration with useCSSVariables=%s', useCSSVariables => {
  it.each(['light', 'dark'])('preserves the server node and updates the %s view', mode => {
    const view = colorMode => (
      <ThemeProvider
        theme={createTheme({
          cssVariables: { prefix: 'app' },
          color: { ink: { _dark: 'white', _light: 'black' } },
          shadow: { card: { main: '0 1px 4px {color.ink}' } },
        })}
        useCSSVariables={useCSSVariables}
      >
        <Sample mode={colorMode} />
      </ThemeProvider>
    );
    const container = document.createElement('div');
    container.innerHTML = renderToString(view(mode));
    const sample = container.firstElementChild;
    const check = colorMode => {
      const ink = colorMode === 'dark' ? 'white' : 'black';
      expect(sample.textContent).toBe('0 1px 4px ' + ink);
      expect(sample.getAttribute('data-ink')).toBe(useCSSVariables ? 'var(--app-color-ink-' + colorMode + ')' : ink);
    };
    check(mode);
    const { rerender } = render(view(mode), { container, hydrate: true });
    expect(container.firstElementChild).toBe(sample);
    const next = mode === 'dark' ? 'light' : 'dark';
    rerender(view(next));
    check(next);
  });
});
