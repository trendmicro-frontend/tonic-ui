import { render, renderHook } from '@testing-library/react';
import React from 'react';
import { ThemeProvider, useTheme } from '../../theme';

const usePadding = (spacing, size) => {
  const { token } = useTheme();
  return token.space(spacing).sub(token.size(size)).css();
};

const PaddingProbe = () => {
  const padding = usePadding('3x', '1q');
  return <div data-testid="padding" data-padding={padding} />;
};

describe('padding from outer spacing', () => {
  it('uses space rather than sizes and preserves a resolved CSS reference', () => {
    const theme = { space: { '3x': '1rem' }, sizes: { '3x': '2rem' } };
    const wrapper = ({ children }) => <ThemeProvider theme={theme}>{children}</ThemeProvider>;
    const { result } = renderHook(
      () => useTheme().token.space('3x').sub('var(--border)').css(),
      { wrapper }
    );
    expect(result.current).toBe('calc(1rem - var(--border))');
  });

  it.each([undefined, null, NaN, Infinity, -Infinity, true])('omits padding for invalid length %p', (value) => {
    const wrapper = ({ children }) => <ThemeProvider>{children}</ThemeProvider>;
    const { result } = renderHook(
      () => useTheme().token.space('3x').sub(value).css(),
      { wrapper }
    );
    expect(result.current).toBeUndefined();
  });

  it('omits padding when a theme token is missing', () => {
    const wrapper = ({ children }) => <ThemeProvider>{children}</ThemeProvider>;
    const { result } = renderHook(() => usePadding('missing', '1q'), { wrapper });
    expect(result.current).toBeUndefined();
  });

  it('uses tokens from the default theme', () => {
    const wrapper = ({ children }) => <ThemeProvider>{children}</ThemeProvider>;
    const { result } = renderHook(() => usePadding('3x', '1q'), { wrapper });
    expect(result.current).toBe('calc(.75rem - .0625rem)');
  });

  it('uses CSS variables with the configured prefix', () => {
    const theme = { cssVariables: { prefix: 'custom' } };
    const wrapper = ({ children }) => <ThemeProvider theme={theme} useCSSVariables>{children}</ThemeProvider>;
    const { result } = renderHook(() => usePadding('3x', '1q'), { wrapper });
    expect(result.current).toBe('calc(var(--custom-space-3x) - var(--custom-sizes-1q))');
  });

  it('omits padding for a missing token with CSS variables enabled', () => {
    const wrapper = ({ children }) => <ThemeProvider useCSSVariables>{children}</ThemeProvider>;
    const { result } = renderHook(() => usePadding('3x', 'missing'), { wrapper });
    expect(result.current).toBeUndefined();
  });

  it('updates a consumer when the theme changes', () => {
    const theme = { space: { '3x': '24px' }, sizes: { '3x': '40px', '1q': '2px' } };
    const nextTheme = { space: { '3x': '16px' }, sizes: { '3x': '48px', '1q': '2px' } };
    const finalTheme = { space: { '3x': '16px' }, sizes: { '3x': '48px', '1q': '4px' } };
    const { getByTestId, rerender } = render(
      <ThemeProvider theme={theme}><PaddingProbe /></ThemeProvider>
    );
    expect(getByTestId('padding').getAttribute('data-padding')).toBe('calc(24px - 2px)');

    rerender(<ThemeProvider theme={nextTheme}><PaddingProbe /></ThemeProvider>);
    expect(getByTestId('padding').getAttribute('data-padding')).toBe('calc(16px - 2px)');

    rerender(<ThemeProvider theme={finalTheme}><PaddingProbe /></ThemeProvider>);
    expect(getByTestId('padding').getAttribute('data-padding')).toBe('calc(16px - 4px)');
  });
});
