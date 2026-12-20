import React, { useCallback, useRef } from 'react';
import { Box, ColorModeProvider, DarkMode, LightMode, TonicProvider, createTheme, useColorMode, useTheme } from '../../../../src';

const ColorSample = ({ id }) => {
  const theme = useTheme();
  return (
    <Box
      data-testid={id}
      sx={{
        boxShadow: 'low',
        fontSize: 'md',
        width: { _: '16x', md: '32x' },
        padding: '1x',
        borderRadius: 'md',
        borderStartStartRadius: 'sm',
        zIndex: 'modal',
        color: theme.token.color('brand').css(),
        backgroundColor: theme.token.color('brand.main').css(),
        borderTopColor: theme.withColorMode('dark').token.color('brand').css(),
        borderBottomColor: theme.withColorMode('light').token.color('brand').css(),
        outlineColor: theme.token.color('label').css(),
      }}
    >
      <Box data-testid={`${id}-down`} sx={{ boxShadow: 'low.down' }} />
      <Box data-testid={`${id}-embedded`} sx={{ boxShadow: 'embedded', color: 'emptyAlias', backgroundColor: 'empty' }} />
      <Box data-testid={`${id}-aliases`} sx={{ color: 'surface', backgroundColor: 'partialAlias', borderColor: 'nullAlias' }} />
    </Box>
  );
};

const ColorScopes = ({ mode, useCSSVariables }) => {
  React.useLayoutEffect(() => {
    const root = document.documentElement;
    const previous = root.getAttribute('data-color-scheme');
    root.setAttribute('data-color-scheme', mode);
    return () => {
      if (previous === null) {
        root.removeAttribute('data-color-scheme');
      } else {
        root.setAttribute('data-color-scheme', previous);
      }
    };
  }, [mode]);
  const theme = React.useMemo(() => createTheme({
    cssVariables: { prefix: 'sample', rootSelector: ':root[data-color-scheme]' },
    brand: { ink: { _light: '#111', _dark: '#eee' } },
    shadow: {
      embedded: { main: '0 1px 4px {color.labelColor}' },
    },
    color: {
      empty: null,
      emptyAlias: '{emptyToken}',
      nullAlias: { main: '{empty}' },
      partial: { _light: null, _dark: 'red' },
      partialAlias: { main: '{partial}' },
      paper: { main: '{brand.ink}' },
      surface: { main: '{paper}' },
      emptyToken: { main: null },
      brand: { main: '{labelColor}' },
      labelColor: { _light: '#111', _dark: '#eee' },
      label: '#123', 'label-dark': '#456', 'label-light': '#789',
    },
  }), []);
  return (
    <TonicProvider theme={theme} colorMode={{ value: mode }} useCSSVariables={useCSSVariables}>
      <ColorSample id="root-sample" />
      <LightMode>
        <ColorSample id="light" />
        <DarkMode>
          <ColorSample id="dark" />
          <LightMode><ColorSample id="nested-light" /></LightMode>
        </DarkMode>
      </LightMode>
    </TonicProvider>
  );
};

const CurrentMode = () => {
  const [mode] = useColorMode();
  return <Box as="output" data-testid="color-mode">{mode}</Box>;
};

const ColorModeFixture = ({ params, record }) => {
  const recordRef = useRef(record);
  recordRef.current = record;
  const onChange = useCallback(mode => recordRef.current({ type: 'color-mode', mode }), []);
  if (params.has('scopes')) {
    return <ColorScopes mode={params.get('colorMode') || 'light'} useCSSVariables={!params.has('noVariables')} />;
  }
  return (
    <ColorModeProvider defaultValue="light" useSystemColorMode onChange={onChange} value={params.has('controlled') ? 'light' : undefined}>
      <CurrentMode />
    </ColorModeProvider>
  );
};

export default ColorModeFixture;
