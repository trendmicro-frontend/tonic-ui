import { createTheme } from '@tonic-ui/react';
import standalonePreset from '@tonic-ui/theme';

const indexedView = createTheme({ size: { custom: '24px' } }).toColorMode();
const explicitSize: string = indexedView.get(['size', 'custom'], 0);
const indexedSize: string | number = indexedView.get('size.notHere', 0);
const optionalSize: string | undefined = indexedView.get(['size', 'notHere']);
// @ts-expect-error An open index does not guarantee the size exists.
indexedView.get('size.notHere').toUpperCase();
// @ts-expect-error A missing array path returns undefined without a fallback.
indexedView.get(['size', 'notHere']).toUpperCase();
// @ts-expect-error An open size map can return the numeric fallback.
indexedView.get('size.notHere', 0).toUpperCase();
// @ts-expect-error Array paths have the same missing-key behavior.
indexedView.get(['size', 'notHere'], 0).toUpperCase();
const segmentView = createTheme({
  zIndex: { probe: { '1.5': 42, 'a]b': 7, 1: { 5: 'nested' } } },
}).toColorMode('light');
declare const dynamicSegment: string;
declare const dynamicIndex: number;
// @ts-expect-error A dynamic key can select a number instead of the fallback.
segmentView.get(['zIndex', 'probe', dynamicSegment], 'missing').toUpperCase();
// @ts-expect-error A dynamic index can select an object instead of the fallback.
segmentView.get(['zIndex', 'probe', dynamicIndex], 'missing').toUpperCase();
const decimalTuple = ['zIndex', 'probe', '1.5'] as const;
const decimalValue: number = segmentView.get(decimalTuple);
const decimalBracket: number = segmentView.get('zIndex.probe[1.5]');
const decimalDotBracket: number = segmentView.get('zIndex.probe.[1.5]');
const nestedSegment: string = segmentView.get('zIndex.probe.1.5');
const closingDouble: number = segmentView.get('zIndex.probe["a]b"]', 'missing');
const closingSingle: number = segmentView.get("zIndex.probe['a]b']", 'missing');
const tupleFallback: number = segmentView.get(['zIndex', 'probe', 'absent'], 42);
// @ts-expect-error A decimal segment is one key, not a nested path.
const invalidDecimal: string = segmentView.get(['zIndex', 'probe', '1.5']);
// @ts-expect-error The closing bracket belongs to the quoted key.
const invalidClosing: string = segmentView.get('zIndex.probe["a]b"]', 'missing');

const escapedView = createTheme({
  zIndex: { probe: { '': { level: 42 }, 'x"y': 11, "x'y": 12, 'x\\y': 13 }, end: { '': 14 } },
}).toColorMode();
const emptySegment: number = escapedView.get('zIndex.probe..level');
const emptyBracket: number = escapedView.get('zIndex.probe[].level');
const trailingEmpty: number = escapedView.get('zIndex.end.');
const escapedDouble: number = escapedView.get('zIndex.probe["x\\"y"]');
const escapedSingle: number = escapedView.get("zIndex.probe['x\\'y']");
const escapedSlash: number = escapedView.get('zIndex.probe["x\\\\y"]');
// @ts-expect-error The escaped key resolves to a numeric layer.
const invalidEscaped: string = escapedView.get('zIndex.probe["x\\"y"]');

const literalView = createTheme({
  zIndex: { 'card["level"]': 42, card: { level: 'nested' }, alias: '{zIndex.card["level"]}' },
}).toColorMode('light');
const bracketLevel: number = literalView.get('zIndex.card["level"]');
const bracketAlias: number = literalView.get('zIndex.alias');
// @ts-expect-error The literal key wins over the nested string.
const nestedLevel: string = literalView.get('zIndex.card["level"]');

interface Layers {
  panel: number;
}
declare const layers: Layers;
const baseLayers = createTheme({ zIndex: layers });
const inheritedModal: number = baseLayers.toColorMode().get('zIndex.modal');
const extendedLayers = createTheme(baseLayers);
const inheritedPanel: number = extendedLayers.toColorMode().get('zIndex.panel');
// @ts-expect-error An inherited layer remains numeric in a fixed mode.
extendedLayers.withColorMode('dark').get('zIndex.panel').toUpperCase();

const viewportTheme = createTheme();
const borderView = viewportTheme.toColorMode('dark');
const legacyPrimary: string = borderView.get('colors.border.primary');
const fixedBorder: string = borderView.get('color.border._fixed.dark.secondary');
const selectedBorder: string = borderView.get('color.border._primary.selected');
const focusRing: string = borderView.get('color._component.keyboardFocused.outerFocusRing');
const barePrimary: string = borderView.color.border.primary;
const enabledBorder: string = borderView.get('color.border.interactive.primary.enabled');
const previousEnabled: string = borderView.get('color.border.primary.enabled');
// @ts-expect-error Direct state reads require the interactive group.
const invalidDirectState = borderView.color.border.primary.enabled;

interface BrandColors {
  ocean: { _light: string; _dark: string };
}
declare const palette: BrandColors;
const branded = createTheme({ color: palette, zIndex: { panel: 42, floating: '{panel}' } });
const brandedAlias = createTheme({ colors: palette });
const ocean: string = brandedAlias.color.ocean._light;
const layered = createTheme(branded, { color: { sand: 'tan' } });
const oceanDark: string = layered.withColorMode('dark').get('colors.ocean');
const floating: number = branded.zIndex.floating;
const repeatedLink = createTheme({
  zIndex: { panel: '{link}', link: '{space.slot}' },
  space: { slot: '{link}', link: 42 },
});
const linkedPanel: number = repeatedLink.zIndex.panel;
// @ts-expect-error The second link resolves in space, not zIndex.
const wrongLinkedPanel: string = repeatedLink.zIndex.panel;
const cyclic = createTheme({ zIndex: { panel: '{link}', link: '{panel}' } });
const unresolvedPanel: string = cyclic.zIndex.panel;
const crossScale = createTheme({ zIndex: { panel: 42, floating: '{panel}' }, space: { offset: '{zIndex.floating}' } });
const offset: number = crossScale.space.offset;
const layeredFloating: number = layered.toColorMode().get('zIndex.floating');
// @ts-expect-error An extended theme retains custom fields without erasing their types.
const wrongOcean: number = layered.color.ocean._dark;
// @ts-expect-error A whole-token reference resolves to the numeric target, not a string.
const wrongFloating: string = branded.toColorMode().get('zIndex.floating');
const rawShadow: string = standalonePreset.shadow.low.main;
const circular: string = standalonePreset.radius.circular;
const flatColor: string = standalonePreset.color['red:70'];
const flatText: string = viewportTheme.toColorMode('dark').get('color.white:primary');
const shadowPair: string = viewportTheme.shadows.low.main._dark;
const resolvedShadow: string = viewportTheme.withColorMode('light').get('shadow.low');
// @ts-expect-error The default reference resolves to a mode pair before a mode is selected.
const unresolvedShadow: string = viewportTheme.shadow.low.main;
const viewportQuery: string = viewportTheme.breakpoints.only('md');
const directContainerQuery: string = viewportTheme.containerQueries.gte('sm');
const namedContainerQuery: string = viewportTheme.containerQueries('sidebar').only('md');
createTheme({ breakpoints: { values: { sm: 0, md: 48 }, unit: 'em' } });
createTheme(viewportTheme, { breakpoints: { values: { lg: 1000 }, unit: 'px' } });
createTheme({ breakpoints: { values: { xs: 0 } } });
const deviceTheme = createTheme(viewportTheme, { breakpoints: { values: { mobile: 0, tablet: 640 } } });
deviceTheme.breakpoints.gte('tablet');
deviceTheme.containerQueries('sidebar').between('mobile', 'tablet');
// @ts-expect-error A replacement scale does not include the default names.
deviceTheme.breakpoints.gte('sm');
// @ts-expect-error Container queries use the same inferred names.
deviceTheme.containerQueries.only('talbet');
const sparseTheme = createTheme({ breakpoints: { values: { mobile: 0, tablet: undefined } } });
sparseTheme.breakpoints.gte('mobile');
// @ts-expect-error Undefined widths omit the breakpoint.
sparseTheme.breakpoints.gte('tablet');
// @ts-expect-error Legacy array config is not accepted.
createTheme({ breakpoints: ['600px'] });
const largestQuery: string = viewportTheme.breakpoints.gte('2xl');
const minWidth: string = viewportTheme.breakpoints.gte('md');
const exclusiveMaxWidth: string = viewportTheme.breakpoints.lt('48rem');
const zeroWidth: string = viewportTheme.breakpoints.gte('xs');
const explicitZeroWidth: string = viewportTheme.breakpoints.gte(0);
// @ts-expect-error Numeric boundaries need an explicit unit.
viewportTheme.breakpoints.gte(48);
// @ts-expect-error A unitless string is not a breakpoint name or length.
viewportTheme.breakpoints.lt('0');
// @ts-expect-error A length must be a string, not an object.
viewportTheme.breakpoints.between('sm', { value: 48, unit: 'rem' });
// @ts-expect-error The previous helper name is not accepted.
viewportTheme.breakpoints.up('md');
// @ts-expect-error The previous helper name is not accepted.
viewportTheme.breakpoints.down('md');
// @ts-expect-error Strict range queries do not use a step option.
createTheme({ breakpoints: { step: 5 } });
// @ts-expect-error only() accepts a key, not a width.
viewportTheme.breakpoints.only('600px');
// @ts-expect-error only() accepts a key, not numeric zero.
viewportTheme.breakpoints.only(0);
// @ts-expect-error Cannot replace the breakpoint snapshot.
viewportTheme.breakpoints = createTheme().breakpoints;
// @ts-expect-error Cannot mutate a width in the snapshot.
viewportTheme.breakpoints.values.md = 1000;

// Basic usage
const myTheme = createTheme({
  color: {
    primary: 'blue',
  },
});

// No arguments
const defaultTheme = createTheme();

// Empty options
const emptyTheme = createTheme({});

// With cssVariables config
const themedWithCSS = createTheme({
  cssVariables: {
    prefix: 'app',
    rootSelector: '#root',
  },
});

// With custom theme scales
const customScales = createTheme({
  color: {
    brand: { 50: '#e3f2fd', 100: '#bbdefb' },
  },
  fontSize: {
    xs: '0.75rem',
  },
  space: {
    '1x': '0.25rem',
  },
});

// Multiple theme objects merged
const mergedTheme = createTheme(
  { color: { primary: 'blue' } },
  { color: { secondary: 'green' } },
  { fontSize: { lg: '1.25rem' } },
);

// Access return value properties
const theme = createTheme({});
const prefix = theme.cssVariablePrefix;
const rootSel = theme.rootSelector;

// @ts-expect-error Query bindings are immutable.
viewportTheme.containerQueries = viewportTheme.containerQueries; // eslint-disable-line no-self-assign -- Deliberate type-contract negative test.
// @ts-expect-error Standalone presets lock the same query binding.
standalonePreset.containerQueries = standalonePreset.containerQueries; // eslint-disable-line no-self-assign -- Deliberate type-contract negative test.

const singular = createTheme({ color: { brand: '#123' }, fontSize: { card: '1rem' } });
const legacy = createTheme({ colors: { brand: '#123' }, fontSizes: { card: '1rem' } });
const extended = createTheme({ layout: { gutter: 10 } }, { letterSpacings: { tight: '-1px' } });
const card: string = legacy.fontSize.card;
const brand: string = singular.colors.brand;
const customSpacing: string = extended.letterSpacing.tight;
const gutter: number = extended.layout.gutter;
// @ts-expect-error Preserve the caller's custom scale type.
const invalidGutter: string = extended.layout.gutter;
// @ts-expect-error Deprecated scale aliases are read-only.
legacy.fontSizes = singular.fontSize;
// @ts-expect-error Deprecated aliases on raw presets have no setter.
standalonePreset.colors = singular.color;
const circle: string = standalonePreset.radius.circle;
const standaloneFont: string = standalonePreset.fontSizes.md;
const standaloneSize: string = standalonePreset.size['1q'];
