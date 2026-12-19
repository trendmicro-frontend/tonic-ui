import React from 'react';
import { useTheme, Box, createTheme } from '@tonic-ui/react';

const layoutTheme = createTheme({ breakpoints: { values: { mobile: 0, tablet: 640 } } });

const $borderWidth = layoutTheme.token.size('1q').scale(1.5);
layoutTheme.token.space('inset', 8).sub(layoutTheme.token.size('divider', '1px')).css();
layoutTheme.token.color('label', 'currentColor').css();
// @ts-expect-error A color default must be a string.
layoutTheme.token.color('label', 1);
const standalone = layoutTheme.withColorMode('dark');
standalone.withColorMode('light').breakpoints.gte('tablet');
// @ts-expect-error A standalone theme has no provider setting.
const standaloneFlag: boolean = layoutTheme.useCSSVariables;
// @ts-expect-error Selecting a mode does not supply the provider setting.
const standaloneModeFlag: boolean = standalone.useCSSVariables;
// @ts-expect-error Chained standalone views retain the optional setting.
const chainedFlag: boolean = standalone.withColorMode('light').useCSSVariables;
// @ts-expect-error Only light and dark are valid modes.
layoutTheme.withColorMode('system');
const padding: string | undefined = layoutTheme.token.space(undefined).sub($borderWidth).add(2).css();
// @ts-expect-error Use token.size() for a dynamic size key.
$borderWidth.sub(['sizes', '1q']);
// @ts-expect-error The path argument is required.
layoutTheme.token.size();
const color: string | undefined = layoutTheme.token.color('text.primary').css();
// @ts-expect-error Colors do not support length arithmetic.
layoutTheme.token.color('text.primary').scale(2);
// @ts-expect-error A multiplier must be unitless.
$borderWidth.scale('2px');
// @ts-expect-error Math expressions are not CSS strings.
const invalidWidth: string = $borderWidth;

function UseLayoutTheme() {
  const { breakpoints, containerQueries } = useTheme<(typeof layoutTheme.breakpoints.keys)[number]>();
  // @ts-expect-error This provider's theme does not define md.
  containerQueries.only('md');
  return <Box width={{ _: '100%', tablet: '50%' }} sx={{ [breakpoints.gte('tablet')]: { display: 'flex' } }} />;
}

// Access resolved color tokens
function UseThemeColors() {
  const theme = useTheme();
  const providerFlag: boolean = theme.useCSSVariables;
  const providerModeFlag: boolean = theme.withColorMode('dark').useCSSVariables;
  theme.withColorMode('dark').token.color('text.primary').css();
  // @ts-expect-error Color tokens are not lengths.
  $borderWidth.sub(theme.token.color('text.primary'));
  // @ts-expect-error Missing keys can produce undefined.
  const width: string = theme.token.size('unknown').css();
  const query: string = theme.breakpoints.between('sm', '1000rem');
  const directContainerQuery: string = theme.containerQueries.gte('xs');
  // @ts-expect-error The resolved theme keeps the query binding immutable.
  theme.containerQueries = theme.containerQueries; // eslint-disable-line no-self-assign -- Deliberate type-contract negative test.
  const namedContainerQuery: string = theme.containerQueries('sidebar').between('18.75rem', 'md');
  // @ts-expect-error Named container queries also require explicit units.
  theme.containerQueries('sidebar').between(18.75, 'md');
  // @ts-expect-error No public negation helper.
  theme.breakpoints.not('md');
  // @ts-expect-error Cannot replace the breakpoint snapshot.
  theme.breakpoints = createTheme().breakpoints;
  return (
    <Box
      sx={{ [query]: { display: 'block' }, [directContainerQuery]: { display: 'none' }, [namedContainerQuery]: { display: 'flex' } }}
      color={theme.colors.text.primary}
      backgroundColor={theme.colors.background.primary}
    >
      Themed text
    </Box>
  );
}

// Access theme scales
function UseThemeScales() {
  const theme = useTheme();
  return (
    <Box
      fontSize={theme.fontSizes.md}
      padding={theme.space['4x']}
      borderRadius={theme.radii.sm}
      fontWeight={theme.fontWeights.semibold}
      lineHeight={theme.lineHeights.normal}
      fontFamily={theme.fonts.base}
    >
      Scaled box
    </Box>
  );
}

// Use the .get() helper
function UseThemeGet() {
  const theme = useTheme();
  return (
    <Box
      color={theme.get('colors.red.600')}
    >
      Via get()
    </Box>
  );
}
