import { render } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server.node';
import { ThemeProvider, createTheme, useTheme } from '..';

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
