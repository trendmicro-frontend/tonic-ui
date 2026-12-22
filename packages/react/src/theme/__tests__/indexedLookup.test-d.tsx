import { createTheme, useTheme } from '@tonic-ui/react';
import { createTheme as createPreset } from '@tonic-ui/theme';
import { resolveTheme } from '@tonic-ui/utils/internal';

// The package resolver exposes the lookup interface, not the raw mode pairs.
const preset = createPreset('px');
declare const dimensionKey: string;
const dynamicSize: string = preset.size[dimensionKey];
const dynamicSpace: string = preset.space[dimensionKey];
const resolvedPreset = resolveTheme(preset);
const darkPreset = resolvedPreset.toColorMode('dark');
const lookup: (path: string, fallback?: unknown) => unknown = darkPreset.get;
// @ts-expect-error Only the supported color modes select a resolved view.
resolvedPreset.toColorMode('sepia');

const labels: Record<string, string> = { ink: 'gold' };
const steps: Record<number, string> = { 1: 'red' };
const nested: Record<string, { ink: string }> = { a: { ink: 'gold' } };
const theme = createTheme({
  labels, steps, nested,
  fixed: { 1: 'red', 'a["ink"]': 42, a: { ink: 'gold' } },
  probe: { other: { _light: 1, _dark: 2 }, mix: 'a {other}', direct: '{other}', plain: 'fixed' },
  modes: {
    absent: { _light: undefined, _dark: undefined },
    branches: { _light: { ink: 'red' }, _dark: { shade: 'blue' } },
    unset: { main: undefined, ink: 'gray' },
    partial: { _dark: undefined, _light: 'red' },
    reverse: { _light: undefined, _dark: 'blue' },
    nil: { _dark: null, _light: null },
    zero: { _dark: 0, _light: 0 },
    empty: { _dark: '', _light: '' },
    off: { _dark: false, _light: false },
  },
  zIndex: { extra: 'auto' },
} as const);
const view = theme.toColorMode('dark');
const direct: 2 = view.get('probe.direct');
const plain: 'fixed' = view.get('probe.plain');
const interpolated: string = view.get('probe.mix');
// @ts-expect-error Interpolation replaces the reference in the source literal.
const sourceText: 'a {other}' = view.get(['probe', 'mix']);
const shade: 'blue' = view.get('modes.branches.shade', 42);
const lightInk: 'red' = view.withColorMode('light').get(['modes', 'branches', 'ink'], 42);
const missingInk: number = view.get('modes.branches.ink', 42);
const unset: ModeResult<{ ink: 'gray' }> = view.get('modes.unset', 42);
// @ts-expect-error An undefined main does not select the numeric fallback.
view.get('modes.unset', 42).toFixed();
// @ts-expect-error Neither mode has a value, so the original object is returned.
view.get('modes.absent', 42).toFixed();
const label: string | number = view.get('labels.absent', 0);
const step: string | number = view.get('steps[2]', 0);
const fixed: 'red' = view.get(['fixed', 1], 0);
const literal: 42 = view.get('fixed.a["ink"]', 0);
const ink: string | number = view.get('nested.a["ink"]', 0);
const bracket: string | number = view.get('nested["a"].ink', 0);
const tuple: string | number = view.get(['nested', 'a', 'ink'], 0);
// @ts-expect-error A missing string key returns the numeric fallback.
view.get('labels.absent', 0).toUpperCase();
// @ts-expect-error A missing numeric key returns the numeric fallback.
view.get('steps[2]', 0).toUpperCase();
// @ts-expect-error Numeric tuple segments have the same missing-key semantics.
view.get(['steps', 2], 0).toUpperCase();
// @ts-expect-error The nested key can return a string, not just the fallback.
view.get('nested.a["ink"]', 0).toFixed();
const zero: 0 = view.get('modes.zero', 42);
const empty: '' = view.get('modes.empty', 42);
const off: false = view.get('modes.off', 42);
// With strictNullChecks off, TypeScript can widen a nullish mode literal to any.
type ModeResult<T> = undefined extends string ? unknown : T;
const red: ModeResult<'red'> = view.get('modes.partial', 0);
const blue: ModeResult<'blue'> = view.withColorMode('light').get('modes.reverse', 0);
const nil: ModeResult<null> = view.get('modes.nil', 42);
// @ts-expect-error Neither a missing mode nor a widened mode guarantees a number.
view.get('modes.partial', 0).toFixed();

function useIndexedTheme(key: 'modal' | 'extra') {
  const ambient = useTheme();
  const provided = useTheme<typeof theme>();
  const fixed: 'red' = useTheme<typeof theme>({ colorMode: 'light' }).get('modes.branches.ink', 42);
  const branch: string | number = provided.get('modes.branches.ink', 42);
  // @ts-expect-error The light mode can return a string.
  provided.get('modes.branches.ink', 42).toFixed();
  const modal: number = ambient.get('zIndex.modal');
  const layer: number | 'auto' = provided.get(['zIndex', key], 0);
  // @ts-expect-error The provider may define a string layer.
  ambient.get(['zIndex', key], 0).toFixed();
  // @ts-expect-error The numeric fallback is possible in a fixed mode too.
  provided.withColorMode('dark').get(['steps', 2], 0).toUpperCase();
}
