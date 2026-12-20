import {
  ThemeProvider as StyledEngineThemeProvider,
} from '@emotion/react';
import React, { useMemo } from 'react';
import { isNullish } from '@tonic-ui/utils';
import { attachDeprecatedThemeKeys } from '@tonic-ui/utils/internal';
import { DefaultPropsProvider } from '../default-props';
import { TONIC_THEME } from './constants';
import createTheme from './createTheme';
import createThemeToken from './createThemeToken';
import defaultTheme from './theme';

/**
 * @param {{ children?: React.ReactNode, theme?: Parameters<typeof createTheme>[0], useCSSVariables?: boolean }} props
 */
const ThemeProvider = ({
  children,
  theme: themeProp,
  useCSSVariables = false,
}) => {
  const baseTheme = useMemo(() => {
    if (isNullish(themeProp)) {
      return defaultTheme;
    }
    return themeProp[TONIC_THEME] === true ? themeProp : createTheme(themeProp);
  }, [themeProp]);

  const theme = useMemo(() => {
    const modeViews = new Map();
    const withColorMode = mode => toColorMode(mode, true);
    const toColorMode = (colorMode = 'light', explicit = false) => {
      const fixedMode = explicit && useCSSVariables ? colorMode : undefined;
      const key = fixedMode ? `fixed-${colorMode}` : colorMode;
      const cached = modeViews.get(key);
      if (cached) {
        return cached;
      }

      // Keep provider settings off the shared mode view and preserve its non-enumerable helpers.
      const resolved = baseTheme.toColorMode(colorMode);
      const descriptors = Object.getOwnPropertyDescriptors(resolved);
      descriptors.useCSSVariables = { value: useCSSVariables, enumerable: true };
      const view = new Proxy({}, {
        get(target, key, receiver) {
          return Reflect.has(target, key) ? Reflect.get(target, key, receiver) : resolved[key];
        },
      });
      descriptors.toColorMode = { value: toColorMode };
      descriptors.withColorMode = { value: withColorMode };
      descriptors.token = { value: createThemeToken(view, fixedMode) };
      Object.defineProperties(view, descriptors);
      modeViews.set(key, view);
      return view;
    };

    // Emotion spreads object themes, which drops the aliases and query descriptors.
    // Use its callback form to carry the descriptors through the final shallow merge.
    const descriptors = {
      breakpoints: Object.getOwnPropertyDescriptor(baseTheme, 'breakpoints'),
      containerQueries: Object.getOwnPropertyDescriptor(baseTheme, 'containerQueries'),
      withColorMode: { value: withColorMode },
      token: { value: toColorMode().token },
    };
    return outer => {
      const merged = { ...outer, ...baseTheme, useCSSVariables, toColorMode };
      Object.defineProperties(merged, descriptors);
      return attachDeprecatedThemeKeys(merged);
    };
  }, [baseTheme, useCSSVariables]);

  return (
    <StyledEngineThemeProvider theme={theme}>
      <DefaultPropsProvider value={baseTheme.components}>
        {children}
      </DefaultPropsProvider>
    </StyledEngineThemeProvider>
  );
};

ThemeProvider.displayName = 'ThemeProvider';

export default ThemeProvider;
