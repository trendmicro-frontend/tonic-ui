import React from 'react';
import { useTheme, Box, createTheme } from '@tonic-ui/react';

const layoutTheme = createTheme({ breakpoints: { values: { mobile: 0, tablet: 640 } } });

const providerTheme = createTheme({
  breakpoints: { values: { narrow: 0, wide: 900 } },
  colors: {
    brand: { 500: { main: { _dark: 0, _light: 'blue' } } },
    action: { fixed: { sample: 'fixed' } },
    custom: { action: 'nested', shade: 'new', _shade: 'exact', dark: 'dark', light: 'light', '': 'empty' },
  },
  flags: { disabled: { main: false }, empty: { main: '' }, nullable: { main: null } },
} as const);

const customTheme = createTheme({ color: { brandInk: 'gold' }, zIndex: { overlayCard: 42 } } as const);

function useCustomThemeChecks(key: 'modal' | 'extra') {
  const ambient = useTheme();
  const mixedTheme = createTheme({ zIndex: { extra: 'auto' } } as const);
  const mixed = useTheme<typeof mixedTheme>();
  const value: number | 'auto' = mixed.get(['zIndex', key], 0);
  const modal: number = ambient.get(['zIndex', 'modal'], 0);
  const fixedModal: number = ambient.withColorMode('dark').get('zIndex.modal');
  // @ts-expect-error The provider can add a nonnumeric layer to the preset.
  ambient.get(['zIndex', key], 0).toFixed();
  // @ts-expect-error Switching modes does not establish the missing branch's type.
  ambient.withColorMode('dark').get(['zIndex', key], 0).toFixed();
  // @ts-expect-error The explicitly typed layer can be 'auto'.
  mixed.get(['zIndex', key], 0).toFixed();
  // @ts-expect-error An untyped provider can supply a string instead of the numeric fallback.
  ambient.get(['color', 'brandInk'], 0).toFixed();
  // @ts-expect-error Switching modes does not reveal the provider's custom keys.
  ambient.withColorMode('dark').get('color.brandInk', 0).toFixed();
  const custom = useTheme<typeof customTheme>();
  const ink: string = custom.get(['color', 'brandInk'], 0);
  const layer: number = custom.withColorMode('light').get('zIndex.overlayCard');
  // @ts-expect-error The explicitly declared layer is numeric.
  custom.get(['zIndex', 'overlayCard']).toUpperCase();
  return { ink, layer };
}

function UseProviderTheme() {
  const current = useTheme<typeof providerTheme>();
  current.breakpoints.only('wide');
  const narrow: number = current.get('breakpoints.values[narrow]', 'missing');
  const missingWidth: string = current.get('breakpoints.values.md', 'missing');
  const missingKey: undefined = current.get('breakpoints.values.md');
  current.get('containerQueries')('sidebar').only('wide');
  // @ts-expect-error Query helpers retain the provider's breakpoint keys.
  current.get('containerQueries.only')('md');
  // @ts-expect-error The provider replaces the default breakpoints.
  current.containerQueries.only('md');
  const ambient: 'blue' | 0 = current.colors.brand[500].main;
  const fixed: 'fixed' = current.get('colors["actions"]._fixed.sample');
  const exact: 'exact' = current.get('color._custom._shade');
  const nested: undefined = current.get('color.custom.actions');
  const reserved: undefined = current.get('color.custom._dark');
  const lightKey: undefined = current.get('color.custom._light');
  const underscore: undefined = current.get('color.custom._');
  const nonColor: undefined = current.get('flags._disabled');
  const dark: 0 = current.withColorMode('dark').get('colors.brand[500]', 'missing');
  const light: 'blue' = useTheme<typeof providerTheme>({ colorMode: 'light' }).color.brand[500].main;
  const disabled: false = current.get('flags.disabled', true);
  const empty: '' = current.get('flags.empty', 'not empty');
  const nullable: null = current.get('flags.nullable', 1);
  const absent: undefined = current.get('flags.missing');
  const fallback: number = current.get('flags.missing', 1);
  const shade: string = current.get('colors.red[600]');
  const weight: number = current.get('fontWeights.bold');
  // @ts-expect-error Context mode can also select zero.
  const wrong: string = current.get('color.brand.500');
  // @ts-expect-error Provider aliases remain read-only.
  current.colors = current.color;
  return <Box color={light} />;
}

const fractionalBorder: string = layoutTheme.get('borderWidth[1.5]');
const fractionalOutline: number = layoutTheme.outline[1.5].outlineWidth;
const semanticOutline: string = layoutTheme.outlineWidth.thinner;
const maximumBorder: number = layoutTheme.border[10].borderWidth;
const $borderWidth = layoutTheme.token.borderWidth(1.5);
const overlap: string | undefined = $borderWidth.negate().css();
layoutTheme.token.outlineWidth(1.5).add($borderWidth).css();
layoutTheme.token.space('inset', 8).sub(layoutTheme.token.size('divider', '1px')).css();
layoutTheme.token.color('label', 'currentColor').css();
// @ts-expect-error A color default must be a string.
layoutTheme.token.color('label', 1);
const standalone = layoutTheme.withColorMode('dark');
standalone.withColorMode('light').breakpoints.gte('tablet');
const tablet: number = standalone.get('breakpoints.values.tablet');
const deviceKey: 'mobile' | 'tablet' = standalone.get('breakpoints.keys[0]');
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
$borderWidth.sub(['size', '1q']);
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
  const md: number = theme.get('breakpoints.values.md');
  const unit: string = theme.get('breakpoints.unit');
  const media: string = theme.get('breakpoints.only')('md');
  const container: string = theme.get('containerQueries.gte')('sm');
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
      color={theme.color.text.primary}
      backgroundColor={theme.color.background.low}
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
      fontSize={theme.fontSize.md}
      padding={theme.space['4x']}
      borderRadius={theme.radius.sm}
      fontWeight={theme.fontWeight.semibold}
      lineHeight={theme.lineHeight.normal}
      fontFamily={theme.fontFamily.base}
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
      color={theme.get('color.red.600')}
    >
      Via get()
    </Box>
  );
}

function DeprecatedThemeReads() {
  const current = useTheme();
  const oldFont: string = current.fontSizes.md;
  const font: string = current.fontSize.md;
  const weight: number = current.get('fontWeights.bold');
  const shade: string = current.get('color.red.600');
  const fallback: number = useTheme<typeof providerTheme>().get('missing.key', 0);
  // @ts-expect-error A provider can supply a custom scale not present in the preset.
  current.get('missing.key', 0).toFixed();
  // @ts-expect-error Numeric theme values are not CSS strings.
  const modal: string = current.get('zIndex.modal');
  // @ts-expect-error Deprecated aliases have no setter.
  current.fontSizes = current.fontSize;
  // @ts-expect-error Resolved aliases remain read-only in fixed modes.
  current.withColorMode('dark').colors = current.color;
  return <Box sx={{ fontSize: font, lineHeight: oldFont }} />;
}
