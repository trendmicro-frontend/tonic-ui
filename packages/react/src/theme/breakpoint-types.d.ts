import type tonicTheme from '@tonic-ui/theme';
import type { Breakpoints, ContainerQueries, DeprecatedThemeKeys, ThemeKeyMap } from '@tonic-ui/utils/internal';
import type { ThemeToken } from './createThemeToken';

type DefaultBreakpoint = (typeof tonicTheme.breakpoints.keys)[number];

// createTheme applies overrides in order; the last supplied values map wins.
type BreakpointNames<Options extends readonly unknown[]> =
  Options extends readonly [...infer Rest, infer Last]
    ? Last extends { breakpoints: { values: infer Values } }
      ? Extract<{ [Name in keyof Values]-?: Values[Name] extends undefined ? never : Name }[keyof Values], string>
      : BreakpointNames<Rest>
    : DefaultBreakpoint;

type Preset = Omit<typeof tonicTheme, keyof ThemeKeyMap | 'breakpoints' | 'containerQueries'>;
// The preset stores a reference string. createTheme resolves it to the down mode pair.
type Defaults = Omit<Preset, 'shadow'> & {
  shadow: { [K in keyof Preset['shadow']]: Preset['shadow'][K] extends { down: infer Down }
    ? Omit<Preset['shadow'][K], 'main'> & { main: Down }
    : Preset['shadow'][K] };
};
type ScaleInput = Record<string, unknown> | readonly unknown[] | string | number | boolean | null;
type ScaleOptions = Partial<Record<keyof Defaults | 'letterSpacing', ScaleInput>>;
type DeprecatedInputs = { -readonly [K in keyof DeprecatedThemeKeys<ScaleOptions>]?: DeprecatedThemeKeys<ScaleOptions>[K] };
export type ThemeOverrides = ThemeScales & ScaleOptions & DeprecatedInputs & {
  breakpoints?: import('@tonic-ui/utils/internal').BreakpointOptions<string>;
};

// Apply the same spelling precedence and layer order as createTheme().
type Merge<A, B> = Omit<A, keyof B> & {
  [K in keyof B]: K extends keyof A
    ? B[K] extends Record<string, unknown> ? A[K] extends Record<string, unknown> ? Merge<A[K], B[K]> : B[K] : B[K]
    : B[K];
};
type CanonicalLayer<T> = Merge<{
  [K in keyof T & keyof ThemeKeyMap as ThemeKeyMap[K]]: T[K];
}, Omit<T, keyof ThemeKeyMap | 'breakpoints' | 'containerQueries' | 'cssVariables'>>;
type ThemeValues<Options extends readonly unknown[], Prev = Defaults> =
  Options extends readonly [infer First, ...infer Rest]
    ? ThemeValues<Rest, string extends keyof First ? Prev : Merge<Prev, CanonicalLayer<First>>>
    : Prev;

type Mode = 'light' | 'dark';
type Selected<T, M extends Mode> = M extends Mode ? `_${M}` extends keyof T
  ? T[`_${M}`] : T[Extract<keyof T, '_light' | '_dark'>] : never;
type ModeValues<T, M extends Mode> = T extends { _light: unknown } | { _dark: unknown }
  ? ModeValues<Selected<T, M>, M>
  : T extends readonly unknown[] | ((...args: never[]) => unknown) ? T
    : T extends object ? { [K in keyof T]: ModeValues<T[K], M> } : T;

type ResolvedScales<T, M extends Mode> = { [K in keyof T]: ModeValues<T[K], M> };

type Property<T, Key extends string> = T extends unknown
  ? Key extends keyof T ? T[Key]
    : Key extends `${infer N extends number}` ? (N extends keyof T ? T[N] : undefined)
      : undefined
  : never;
type DotPath<T, Path extends string> = Path extends `${infer Head}.${infer Tail}`
  ? DotPath<Property<T, Head>, Tail> : Property<T, Path>;
type Unquote<S extends string> = S extends `'${infer Key}'` | `"${infer Key}"` ? Key : S;
type TokenAt<T, Path extends string> = Path extends `${infer Head}[${infer Key}]${infer Tail}`
  ? TokenAt<Property<Head extends '' ? T : DotPath<T, Head>, Unquote<Key>>, Tail extends `.${infer Rest}` ? Rest : Tail>
  : Path extends '' ? T : DotPath<T, Path>;
type Main<T> = T extends { main: infer Value } ? Value extends undefined ? T : Value : T;
type WithFallback<T, Fallback> = T extends undefined ? Fallback : T;
type Lookup<T, Path extends string, Fallback> = string extends Path ? unknown
  : Path extends keyof T ? Main<T[Path]>
    : Main<WithFallback<TokenAt<T, Path>, Fallback>>;

type ThemeData<Name extends string, T extends Record<string, unknown>> = ThemeScales & T & DeprecatedThemeKeys<T> & {
  readonly token: ThemeToken;
  readonly breakpoints: Breakpoints<Name>;
  readonly containerQueries: ContainerQueries<Name>;
  readonly cssVariablePrefix: string;
  readonly cssVariables: Readonly<Record<string, string | number>>;
  readonly rootSelector: string;
};

interface ModeSelectors<Name extends string, CSS extends boolean | undefined, T extends Record<string, unknown>> {
  toColorMode<M extends Mode = 'light'>(mode?: M): ThemeView<Name, CSS, T, M>;
  withColorMode<M extends Mode>(mode: M): ThemeView<Name, CSS, T, M>;
}

export type ThemeView<
  Name extends string,
  CSS extends boolean | undefined = boolean,
  T extends Record<string, unknown> = Defaults,
  M extends Mode = Mode,
> = ThemeData<Name, ResolvedScales<T, M>> & ModeSelectors<Name, CSS, T> & {
  readonly useCSSVariables: CSS;
  get<Path extends string, Fallback = undefined>(path: Path, defaultValue?: Fallback): Lookup<
    ResolvedScales<T, M> & DeprecatedThemeKeys<ResolvedScales<T, M>>, Path, Fallback
  >;
};

export type CreatedTheme<Options extends readonly unknown[]> = ThemeData<BreakpointNames<Options>, ThemeValues<Options>> &
  ModeSelectors<BreakpointNames<Options>, boolean | undefined, ThemeValues<Options>> &
  { readonly useCSSVariables?: boolean };

// Accept the provider's created theme or the original breakpoint-name union.
type Provider = string | { breakpoints: { keys: readonly string[] } };
type ProviderView<P extends Provider, M extends Mode> = [P] extends [string] ? ThemeView<P & string, boolean, Defaults, M>
  : P extends { breakpoints: { keys: readonly (infer Name extends string)[] } }
    ? ThemeView<Name, boolean, {
      [K in keyof P as string extends K ? never : K extends keyof ThemeKeyMap | 'breakpoints' | 'containerQueries' |
      'cssVariablePrefix' | 'cssVariables' | 'rootSelector' | 'token' | 'useCSSVariables' | 'toColorMode' | 'withColorMode'
        ? never : K]: P[K];
    }, M> : never;

export interface UseTheme {
  <P extends Provider = DefaultBreakpoint>(options: { colorMode: 'dark' }): ProviderView<P, 'dark'>;
  <P extends Provider = DefaultBreakpoint>(options: { colorMode: 'light' }): ProviderView<P, 'light'>;
  <P extends Provider = DefaultBreakpoint>(options?: { colorMode?: Mode }): ProviderView<P, Mode>;
}
