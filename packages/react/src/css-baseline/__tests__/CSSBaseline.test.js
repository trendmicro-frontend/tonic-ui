import { Global, ThemeProvider } from '@emotion/react';
import { render } from '@testing-library/react';
import React from 'react';
import CSSBaseline from '../CSSBaseline';

it.each([
  ['neither stack is set', {}, 'Georgia', 'monospace, monospace'],
  ['only the base stack is set', { fontFamily: { base: 'Arial' } }, 'Arial', 'monospace, monospace'],
  ['only the mono stack is set', { fontFamily: { mono: 'Consolas' } }, 'Georgia', 'Consolas'],
])('only overrides fonts supplied by the theme when %s', (_, theme, expectedBase, expectedMono) => {
  const { container } = render(
    <ThemeProvider theme={theme}>
      <Global styles={{ html: { fontFamily: 'Georgia' } }} />
      <CSSBaseline />
      <pre>Preformatted</pre>
      <code>Code</code>
      <kbd>Key</kbd>
      <samp>Output</samp>
    </ThemeProvider>,
  );

  expect(getComputedStyle(document.documentElement).fontFamily).toBe(expectedBase);
  for (const element of container.children) {
    expect(getComputedStyle(element).fontFamily.split(/,\s*/)).toEqual(expectedMono.split(', '));
  }
});
