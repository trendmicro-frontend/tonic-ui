import type tonicTheme from '@tonic-ui/theme';
import type { Breakpoints, ContainerQueries } from '@tonic-ui/utils/internal';
import type { ThemeToken } from './createThemeToken';

type DefaultBreakpoint = (typeof tonicTheme.breakpoints.keys)[number];

// createTheme applies overrides in order; the last supplied values map wins.
type BreakpointNames<Options extends readonly unknown[]> =
  Options extends readonly [...infer Rest, infer Last]
    ? Last extends { breakpoints: { values: infer Values } }
      ? Extract<{ [Name in keyof Values]-?: Values[Name] extends undefined ? never : Name }[keyof Values], string>
      : BreakpointNames<Rest>
    : DefaultBreakpoint;

export type ThemeView<Name extends string, CSSVariables extends boolean | undefined = boolean> = ThemeScales & {
  readonly token: ThemeToken;
  readonly breakpoints: Breakpoints<Name>;
  readonly containerQueries: ContainerQueries<Name>;
  readonly useCSSVariables: CSSVariables;
  readonly cssVariablePrefix: string;
  readonly cssVariables: Record<string, string | number>;
  get(path: string, defaultValue?: string): string;
  withColorMode(mode: 'light' | 'dark'): ThemeView<Name, CSSVariables>;
};

export type CreatedTheme<Options extends readonly unknown[]> = ThemeScales & {
  readonly breakpoints: Breakpoints<BreakpointNames<Options>>;
  readonly containerQueries: ContainerQueries<BreakpointNames<Options>>;
  readonly token: ThemeToken;
  readonly useCSSVariables?: boolean;
  withColorMode(mode: 'light' | 'dark'): ThemeView<BreakpointNames<Options>, boolean | undefined>;
  cssVariablePrefix: string;
  cssVariables: ThemeScales;
  rootSelector: string;
};
