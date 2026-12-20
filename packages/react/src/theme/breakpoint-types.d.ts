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
// Accept interfaces without an index signature and contextually preserve literal references.
type TokenObject = object | { [key: string]: `{${string}}` | TokenObject };
type ScaleInput = TokenObject | string | number | boolean | null;
type ScaleOptions = Partial<Record<keyof Defaults | 'letterSpacing', ScaleInput>>;
type DeprecatedInputs = { -readonly [K in keyof DeprecatedThemeKeys<ScaleOptions>]?: DeprecatedThemeKeys<ScaleOptions>[K] };
export type ThemeOverrides = ThemeScales & ScaleOptions & DeprecatedInputs & {
  breakpoints?: import('@tonic-ui/utils/internal').BreakpointOptions<string>;
};

// Apply the same spelling precedence and layer order as createTheme().
type Merge<A, B> = A extends readonly unknown[] ? B : B extends readonly unknown[] ? B
  : A extends object ? B extends object
    ? Omit<A, keyof B> & { [K in keyof B]: K extends keyof A ? Merge<A[K], B[K]> : B[K] }
    : B : B;
// Created themes carry an open index signature and helpers that are not scale overrides.
type ProviderScales<T> = {
  [K in keyof T as string extends K ? never : K extends keyof ThemeKeyMap | 'breakpoints' | 'containerQueries' |
  'cssVariablePrefix' | 'cssVariables' | 'rootSelector' | 'token' | 'useCSSVariables' | 'toColorMode' | 'withColorMode'
    ? never : K]: T[K];
};
type LegacyLayer<T> = { [K in keyof T as K extends keyof ThemeKeyMap ? ThemeKeyMap[K] : never]: T[K] };
type Layer<T> = T extends { toColorMode: unknown } ? ProviderScales<T>
  : Merge<LegacyLayer<T>, ProviderScales<T>>;
type ThemeValues<Options extends readonly unknown[], Scales = Defaults> =
  Options extends readonly [infer First, ...infer Rest]
    ? ThemeValues<Rest, Merge<Scales, Layer<First>>>
    : ResolveScales<Scales>;

// Whole-token references preserve the target type. Inline substitutions remain strings.
// An open scale index does not prove that a cross-scale path exists locally.
type ExplicitTokens<T> = { [K in keyof T as string extends K ? never : number extends K ? never : K]: T[K] };
// Keep a possible miss distinct from undefined even without strictNullChecks.
interface IndexMiss {
  readonly missing: unique symbol;
}
type IndexedMissing<T, Key extends string, Missing> = Key extends `${infer N extends number}`
  ? Key extends keyof ExplicitTokens<T> ? never : N extends keyof ExplicitTokens<T> ? never
    : number extends keyof T ? Missing : string extends keyof T ? Missing : never
  : string extends keyof T ? Key extends keyof ExplicitTokens<T> ? never : Missing : never;
type LocalReference<T, Domain extends keyof T, Path extends string, Local = ExplicitTokens<T[Domain]>> =
  Path extends keyof Local ? Local[Path]
    : TokenAt<Local, PathKeys<Path>, Domain extends 'color' ? 'color' : 'other'>;
type ThemePathKeys<T, Path extends string> = Path extends `${infer Scale}.${infer Key}`
  ? (Scale extends keyof ThemeKeyMap ? ThemeKeyMap[Scale] : Scale) extends infer Domain extends keyof T
      ? Key extends keyof ExplicitTokens<T[Domain]> & `${string}[${string}` ? [Scale, Key] : PathKeys<Path>
      : PathKeys<Path>
  : PathKeys<Path>;
type GlobalReference<T, Keys extends string[], Seen extends [PropertyKey, string]> =
  Keys extends [infer Head extends string, ...infer Rest extends string[]]
    ? (Head extends keyof ThemeKeyMap ? ThemeKeyMap[Head] : Head) extends infer Domain
        ? Domain extends keyof T
          ? ResolveValue<T, Domain, Main<WithFallback<TokenAt<T, [Domain & string, ...Rest]>, string>>, Seen>
          : string
        : never
    : string;
type ResolveValue<T, Domain extends keyof T, Value, Seen extends [PropertyKey, string] = never> =
  Value extends `{${infer Path}}` ? [Domain, Path] extends Seen ? string
    : LocalReference<T, Domain, Path> extends infer Target
      ? Target extends undefined ? GlobalReference<T, ThemePathKeys<T, Path>, Seen | [Domain, Path]>
        : ResolveValue<T, Domain, Main<Target>, Seen | [Domain, Path]>
      : never
    : Value extends readonly unknown[] | ((...args: never[]) => unknown) ? Value
      : Value extends object ? { [K in keyof Value]: ResolveValue<T, Domain, Value[K], Seen> }
        : Value extends `${string}{${string}}${string}` ? string : Value;
type ResolveScales<T> = { [K in keyof T]: ResolveValue<T, K, T[K]> };

type Mode = 'light' | 'dark';
type Selected<T, M extends Mode> = M extends Mode ? `_${M}` extends keyof T
  ? WithFallback<T[`_${M}`], T[Extract<keyof T, M extends 'dark' ? '_light' : '_dark'>]>
  : T[Extract<keyof T, '_light' | '_dark'>] : never;
type ModeValues<T, M extends Mode> = 0 extends (1 & T) ? unknown
  : T extends { _light: unknown } | { _dark: unknown }
    ? [T[Extract<keyof T, '_dark' | '_light'>]] extends [undefined] ? T : ModeValues<Selected<T, M>, M>
    : T extends readonly unknown[] | ((...args: never[]) => unknown) ? T
      : T extends object ? { [K in keyof T]: ModeValues<T[K], M> } : T;

type ResolvedScales<T, M extends Mode> = { [K in keyof T]: ModeValues<T[K], M> };

type Property<T, Key extends string, Absent = undefined> = T extends unknown
  ? Key extends keyof T ? T[Key]
    : Key extends `${infer N extends number}` ? (N extends keyof T ? T[N] : Absent)
      : Absent
  : never;
type DotKeys<Path extends string> = Path extends `${infer Head}.${infer Tail}`
  ? [Head, ...DotKeys<Tail>] : [Path];
type UnescapeKey<S extends string> = S extends `${infer Head}\\${infer Char}${infer Tail}`
  ? `${Head}${Char}${UnescapeKey<Tail>}` : S;
type BracketKeys<Path extends string> = Path extends `"${infer Key}"]${infer Tail}`
  ? [UnescapeKey<Key>, Tail]
  : Path extends `'${infer Key}']${infer Tail}` ? [UnescapeKey<Key>, Tail]
    : Path extends `${infer Key}]${infer Tail}` ? [Key, Tail] : never;
type PathKeys<Path extends string> = Path extends `${infer Head}[${infer Body}`
  ? BracketKeys<Body> extends [infer Key extends string, infer Tail extends string]
    ? [...Head extends '' ? [] : Head extends `${infer Prefix}.` ? DotKeys<Prefix> : DotKeys<Head>, Key,
        ...Tail extends '' ? [] : PathKeys<Tail extends `.${infer Rest}` ? Rest : Tail>]
    : never
  : DotKeys<Path>;

type PathSegments = readonly (string | number)[];
type DynamicPath<Path extends PathSegments> = number extends Path['length'] | Path[number] ? true
  : string extends Path[number] ? true : false;
type SegmentKeys<Path extends PathSegments> = { -readonly [K in keyof Path]: `${Path[K]}` };

type Scope = 'theme' | 'color' | 'nestedColor' | 'border' | 'other';
type ChildScope<S extends Scope, Key extends string> = S extends 'theme'
  ? Key extends 'color' | 'colors' ? 'color' : 'other'
  : S extends 'color' ? Key extends 'border' ? 'border' : 'nestedColor'
    : S extends 'other' ? 'other' : 'nestedColor';
type LegacyKey<S extends Scope, Key extends string> = S extends 'other' | 'theme' ? Key
  : Key extends '_' | '_dark' | '_light' ? Key
    : Key extends `_${infer Name}` ? Name
      : S extends 'color' ? Key extends 'actions' ? 'action' : Key : Key;
// An exact custom key wins even when a later segment is missing.
type Segment<T, S extends Scope, Key extends string, Absent> = T extends unknown
  ? Key extends keyof T ? T[Key] : Property<T, LegacyKey<S, Key>, Absent>
  : never;
type BorderSegment<T, Key extends string, Rest extends string[], Absent> = T extends { interactive: infer I }
  ? Key extends keyof T
    ? Key extends 'primary' ? Rest extends [infer State extends string, ...string[]]
      ? State extends keyof T[Key] ? T[Key] : State extends keyof Property<I, Key> ? Property<I, Key> : T[Key]
      : T[Key] : T[Key]
    : Key extends 'decorative' ? Rest extends [] ? Absent : T
      : LegacyKey<'border', Key> extends keyof I ? Property<I, LegacyKey<'border', Key>> : Segment<T, 'border', Key, Absent>
  : Segment<T, 'border', Key, Absent>;
type TokenAt<T, Keys extends string[], S extends Scope = 'theme', Missing = never, Absent = undefined> =
  Keys extends [infer Key extends string, ...infer Rest extends string[]]
    ? IndexedMissing<T, Key, Missing> | TokenAt<S extends 'border' ? BorderSegment<T, Key, Rest, Absent> : Segment<T, S, Key, Absent>, Rest, ChildScope<S, Key>, Missing, Absent> : T;
// Array segments are literal keys. Only string paths use color migrations.
type ExactAt<T, Keys extends string[], Absent> = Keys extends [infer Key extends string, ...infer Rest extends string[]]
  ? IndexedMissing<T, Key, IndexMiss> | ExactAt<Property<T, Key, Absent>, Rest, Absent> : T;
type Main<T> = T extends { main: infer Value } ? Value extends undefined ? T : Value : T;
type WithFallback<T, Fallback> = T extends undefined | IndexMiss ? Fallback : T;
// An untyped provider can supply a key absent from the preset. Preserve it before unions collapse.
type AbsentKey<Ambient extends boolean> = Ambient extends true ? unknown : undefined;
type Lookup<T, Path extends string, Fallback, Ambient extends boolean> = string extends Path ? unknown
  : Path extends keyof T ? Main<T[Path]>
    : Main<WithFallback<TokenAt<T, ThemePathKeys<T, Path>, 'theme', IndexMiss, AbsentKey<Ambient>>, Fallback>>;

type LookupScales<Name extends string, T extends Record<string, unknown>> = T & DeprecatedThemeKeys<T> & {
  // Concrete names come from the active values map; dynamic keys can still be absent.
  readonly breakpoints: Breakpoints<Name> & (string extends Name ? unknown : {
    readonly values: Readonly<Record<Name, number>>;
  });
  readonly containerQueries: ContainerQueries<Name>;
};

type ThemeData<Name extends string, T extends Record<string, unknown>> = ThemeScales & LookupScales<Name, T> & {
  readonly token: ThemeToken;
  readonly cssVariablePrefix: string;
  readonly cssVariables: Readonly<Record<string, string | number>>;
  readonly rootSelector: string;
};

interface ModeSelectors<Name extends string, CSS extends boolean | undefined, T extends Record<string, unknown>, Ambient extends boolean = false> {
  toColorMode<M extends Mode = 'light'>(mode?: M): ThemeView<Name, CSS, T, M, Ambient>;
  withColorMode<M extends Mode>(mode: M): ThemeView<Name, CSS, T, M, Ambient>;
}

export type ThemeView<
  Name extends string,
  CSS extends boolean | undefined = boolean,
  T extends Record<string, unknown> = Defaults,
  M extends Mode = Mode,
  Ambient extends boolean = false,
> = ThemeData<Name, ResolvedScales<T, M>> & ModeSelectors<Name, CSS, T, Ambient> & {
  readonly useCSSVariables: CSS;
  get<const Path extends PathSegments, Fallback = undefined>(path: Path, defaultValue?: Fallback):
  DynamicPath<Path> extends true ? unknown : Path extends readonly [] ? Fallback : Main<WithFallback<ExactAt<LookupScales<Name, ResolvedScales<T, M>>, SegmentKeys<Path>, AbsentKey<Ambient>>, Fallback>>;
  get<Path extends string, Fallback = undefined>(path: Path, defaultValue?: Fallback): Lookup<
    LookupScales<Name, ResolvedScales<T, M>>, Path, Fallback, Ambient
  >;
};

export type CreatedTheme<Options extends readonly unknown[]> = ThemeData<BreakpointNames<Options>, ThemeValues<Options>> &
  ModeSelectors<BreakpointNames<Options>, boolean | undefined, ThemeValues<Options>> &
  { readonly useCSSVariables?: boolean };

// Accept the provider's created theme or the original breakpoint-name union.
type Provider = string | { breakpoints: { keys: readonly string[] } };
type ProviderView<P extends Provider, M extends Mode> = [P] extends [string] ? ThemeView<P & string, boolean, Defaults, M, true>
  : P extends { breakpoints: { keys: readonly (infer Name extends string)[] } }
    ? ThemeView<Name, boolean, ProviderScales<P>, M> : never;

export interface UseTheme {
  <P extends Provider = DefaultBreakpoint>(options: { colorMode: 'dark' }): ProviderView<P, 'dark'>;
  <P extends Provider = DefaultBreakpoint>(options: { colorMode: 'light' }): ProviderView<P, 'light'>;
  <P extends Provider = DefaultBreakpoint>(options?: { colorMode?: Mode }): ProviderView<P, Mode>;
}
