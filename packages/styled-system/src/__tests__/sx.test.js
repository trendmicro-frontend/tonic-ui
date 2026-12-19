import { createBreakpoints, createContainerQueries } from '@tonic-ui/utils/internal';
import { sx } from '@tonic-ui/styled-system/src';

const defaultTheme = {
  border: {
    1: '.0625rem solid',
    2: '.125rem solid',
    3: '.1875rem solid',
    4: '.25rem solid',
    5: '.3125rem solid',
  },
  breakpoints: createBreakpoints({
    values: { sm: 40, md: 48, lg: 64, xl: 80, '2xl': 96 },
    unit: 'rem',
  }),
  color: {
    transparent: 'transparent',
    current: 'currentColor',
    'red:100': '#6e0002',
    'red:90': '#9d0003',
    'red:80': '#b80003',
    'red:70': '#d71920',
    'red:60': '#e52630',
    'red:50': '#f24c4f',
    'red:40': '#f46f71',
    'red:30': '#fd999a',
    'red:20': '#fcc3c4',
    'red:10': '#fee1e2',
    'magenta:100': '#750037',
    'magenta:90': '#960043',
    'magenta:80': '#b3004c',
    'magenta:70': '#ca0455',
    'magenta:60': '#dc1d68',
    'magenta:50': '#e94181',
    'magenta:40': '#f36fa0',
    'magenta:30': '#f9a0c1',
    'magenta:20': '#fcc3d8',
    'magenta:10': '#fee1ec',
    'purple:100': '#460086',
    'purple:90': '#5300a5',
    'purple:80': '#6304ca',
    'purple:70': '#771ddc',
    'purple:60': '#8f41e9',
    'purple:50': '#ab6ff3',
    'purple:40': '#bb89f6',
    'purple:30': '#cca6f9',
    'purple:20': '#ddc3fc',
    'purple:10': '#eee1fe',
    'blue:100': '#002a7e',
    'blue:90': '#00349d',
    'blue:80': '#003db8',
    'blue:70': '#0547cd',
    'blue:60': '#1e5ede',
    'blue:50': '#578aef',
    'blue:40': '#6f9bf4',
    'blue:30': '#95b7fc',
    'blue:20': '#c3d6fc',
    'blue:10': '#e1ebfe',
    'green:100': '#003011',
    'green:90': '#00461a',
    'green:80': '#005c24',
    'green:70': '#00712e',
    'green:60': '#008539',
    'green:50': '#00a94f',
    'green:40': '#04c45a',
    'green:30': '#40e884',
    'green:20': '#89f6b2',
    'green:10': '#c3fcd8',
    'teal:100': '#004034',
    'teal:90': '#005242',
    'teal:80': '#006451',
    'teal:70': '#00755f',
    'teal:60': '#00866c',
    'teal:50': '#00a584',
    'teal:40': '#04caa1',
    'teal:30': '#41e9c5',
    'teal:20': '#89f6df',
    'teal:10': '#c3fcf0',
    'cyan:100': '#003664',
    'cyan:90': '#004575',
    'cyan:80': '#005486',
    'cyan:70': '#006496',
    'cyan:60': '#0075a5',
    'cyan:50': '#0095bf',
    'cyan:40': '#10b4d3',
    'cyan:30': '#41d8e9',
    'cyan:20': '#89f0f6',
    'cyan:10': '#c3f9fc',
    'gray:100': '#151515',
    'gray:90': '#212121',
    'gray:80': '#303030',
    'gray:70': '#424242',
    'gray:60': '#5e5e5e',
    'gray:50': '#8a8a8a',
    'gray:40': '#adadad',
    'gray:30': '#c9c9c9',
    'gray:20': '#e0e0e0',
    'gray:10': '#f2f2f2',
    'orange:50': '#ff7633',
    'yellow:50': '#faba2a',
    'white:emphasis': 'rgba(255, 255, 255, 1.0)',
    'white:primary': 'rgba(255, 255, 255, .92)',
    'white:secondary': 'rgba(255, 255, 255, .60)',
    'white:tertiary': 'rgba(255, 255, 255, .47)',
    'white:disabled': 'rgba(255, 255, 255, .28)',
    'black:emphasis': 'rgba(0, 0, 0, 1.0)',
    'black:primary': 'rgba(0, 0, 0, .92)',
    'black:secondary': 'rgba(0, 0, 0, .65)',
    'black:tertiary': 'rgba(0, 0, 0, .54)',
    'black:disabled': 'rgba(0, 0, 0, .30)',
  },
  fontFamily: {
    base: '"Segoe UI", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Helvetica, Arial, sans-serif',
    mono: '"Segoe UI Mono", "SFMono-Medium", "SF Mono", Menlo, Consolas, Courier, monospace',
  },
  fontSize: {
    xs: '.75rem',
    sm: '.875rem',
    md: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '1.75rem',
    '4xl': '2rem',
  },
  fontWeight: {
    thin: 100,
    extralight: 200,
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
    black: 900,
  },
  lineHeight: {
    normal: 'normal',
    base: '1.5',
    xs: '1.125rem',
    sm: '1.25rem',
    md: '1.375rem',
    lg: '1.5rem',
    xl: '1.75rem',
    '2xl': '2rem',
    '3xl': '2.25rem',
    '4xl': '2.5rem',
  },
  outline: {
    1: '.0625rem solid',
    2: '.125rem solid',
    3: '.1875rem solid',
    4: '.25rem solid',
    5: '.3125rem solid',
  },
  radius: {
    circular: '624.9375rem',
    none: 0,
    sm: '.1875rem',
    md: '.375rem',
    lg: '.75rem',
  },
  shadow: {
    none: 'none',
  },
  size: {
    '1q': '.0625rem',
    '2q': '.125rem',
    '3q': '.1875rem',
    '4q': '.25rem',
    '5q': '.3125rem',
    '6q': '.375rem',
    '7q': '.4375rem',
    '8q': '.5rem',
    '9q': '.5625rem',
    '10q': '.625rem',
    '1h': '.125rem',
    '2h': '.25rem',
    '3h': '.375rem',
    '4h': '.5rem',
    '5h': '.625rem',
    '6h': '.75rem',
    '7h': '.875rem',
    '8h': '1rem',
    '9h': '1.125rem',
    '10h': '1.25rem',
    '1x': '.25rem',
    '2x': '.5rem',
    '3x': '.75rem',
    '4x': '1rem',
    '5x': '1.25rem',
    '6x': '1.5rem',
    '7x': '1.75rem',
    '8x': '2rem',
    '9x': '2.25rem',
    '10x': '2.5rem',
    '11x': '2.75rem',
    '12x': '3rem',
    '13x': '3.25rem',
    '14x': '3.5rem',
    '15x': '3.75rem',
    '16x': '4rem',
    '17x': '4.25rem',
    '18x': '4.5rem',
    '19x': '4.75rem',
    '20x': '5rem',
    '24x': '6rem',
    '32x': '8rem',
    '40x': '10rem',
    '48x': '12rem',
    '56x': '14rem',
    '64x': '16rem',
  },
  space: {
    '1q': '.0625rem',
    '2q': '.125rem',
    '3q': '.1875rem',
    '4q': '.25rem',
    '5q': '.3125rem',
    '6q': '.375rem',
    '7q': '.4375rem',
    '8q': '.5rem',
    '9q': '.5625rem',
    '10q': '.625rem',
    '1h': '.125rem',
    '2h': '.25rem',
    '3h': '.375rem',
    '4h': '.5rem',
    '5h': '.625rem',
    '6h': '.75rem',
    '7h': '.875rem',
    '8h': '1rem',
    '9h': '1.125rem',
    '10h': '1.25rem',
    '1x': '.25rem',
    '2x': '.5rem',
    '3x': '.75rem',
    '4x': '1rem',
    '5x': '1.25rem',
    '6x': '1.5rem',
    '7x': '1.75rem',
    '8x': '2rem',
    '9x': '2.25rem',
    '10x': '2.5rem',
    '11x': '2.75rem',
    '12x': '3rem',
    '13x': '3.25rem',
    '14x': '3.5rem',
    '15x': '3.75rem',
    '16x': '4rem',
    '17x': '4.25rem',
    '18x': '4.5rem',
    '19x': '4.75rem',
    '20x': '5rem',
    '24x': '6rem',
    '32x': '8rem',
    '40x': '10rem',
    '48x': '12rem',
    '56x': '14rem',
    '64x': '16rem',
  },
  zIndex: {
    hide: -1,
    auto: 'auto',
    base: 0,
    dropdown: 1000,
    sticky: 1100,
    fixed: 1200,
    overlay: 1300,
    drawer: 1400,
    modal: 1500,
    popover: 1600,
    toast: 1700,
    tooltip: 1800,
  },
};

test('should pass', () => {
  const theme = {
    ...defaultTheme,
    useCSSVariables: true,
    cssVariablePrefix: 'tonic',
    cssVariables: {
      '--tonic-border-1': '.0625rem solid',
      '--tonic-border-2': '.125rem solid',
      '--tonic-border-3': '.1875rem solid',
      '--tonic-border-4': '.25rem solid',
      '--tonic-border-5': '.3125rem solid',
      '--tonic-color-transparent': 'transparent',
      '--tonic-color-current': 'currentColor',
      '--tonic-color-red_100': '#6e0002',
      '--tonic-color-red_90': '#9d0003',
      '--tonic-color-red_80': '#b80003',
      '--tonic-color-red_70': '#d71920',
      '--tonic-color-red_60': '#e52630',
      '--tonic-color-red_50': '#f24c4f',
      '--tonic-color-red_40': '#f46f71',
      '--tonic-color-red_30': '#fd999a',
      '--tonic-color-red_20': '#fcc3c4',
      '--tonic-color-red_10': '#fee1e2',
      '--tonic-color-magenta_100': '#750037',
      '--tonic-color-magenta_90': '#960043',
      '--tonic-color-magenta_80': '#b3004c',
      '--tonic-color-magenta_70': '#ca0455',
      '--tonic-color-magenta_60': '#dc1d68',
      '--tonic-color-magenta_50': '#e94181',
      '--tonic-color-magenta_40': '#f36fa0',
      '--tonic-color-magenta_30': '#f9a0c1',
      '--tonic-color-magenta_20': '#fcc3d8',
      '--tonic-color-magenta_10': '#fee1ec',
      '--tonic-color-purple_100': '#460086',
      '--tonic-color-purple_90': '#5300a5',
      '--tonic-color-purple_80': '#6304ca',
      '--tonic-color-purple_70': '#771ddc',
      '--tonic-color-purple_60': '#8f41e9',
      '--tonic-color-purple_50': '#ab6ff3',
      '--tonic-color-purple_40': '#bb89f6',
      '--tonic-color-purple_30': '#cca6f9',
      '--tonic-color-purple_20': '#ddc3fc',
      '--tonic-color-purple_10': '#eee1fe',
      '--tonic-color-blue_100': '#002a7e',
      '--tonic-color-blue_90': '#00349d',
      '--tonic-color-blue_80': '#003db8',
      '--tonic-color-blue_70': '#0547cd',
      '--tonic-color-blue_60': '#1e5ede',
      '--tonic-color-blue_50': '#578aef',
      '--tonic-color-blue_40': '#6f9bf4',
      '--tonic-color-blue_30': '#95b7fc',
      '--tonic-color-blue_20': '#c3d6fc',
      '--tonic-color-blue_10': '#e1ebfe',
      '--tonic-color-green_100': '#003011',
      '--tonic-color-green_90': '#00461a',
      '--tonic-color-green_80': '#005c24',
      '--tonic-color-green_70': '#00712e',
      '--tonic-color-green_60': '#008539',
      '--tonic-color-green_50': '#00a94f',
      '--tonic-color-green_40': '#04c45a',
      '--tonic-color-green_30': '#40e884',
      '--tonic-color-green_20': '#89f6b2',
      '--tonic-color-green_10': '#c3fcd8',
      '--tonic-color-teal_100': '#004034',
      '--tonic-color-teal_90': '#005242',
      '--tonic-color-teal_80': '#006451',
      '--tonic-color-teal_70': '#00755f',
      '--tonic-color-teal_60': '#00866c',
      '--tonic-color-teal_50': '#00a584',
      '--tonic-color-teal_40': '#04caa1',
      '--tonic-color-teal_30': '#41e9c5',
      '--tonic-color-teal_20': '#89f6df',
      '--tonic-color-teal_10': '#c3fcf0',
      '--tonic-color-cyan_100': '#003664',
      '--tonic-color-cyan_90': '#004575',
      '--tonic-color-cyan_80': '#005486',
      '--tonic-color-cyan_70': '#006496',
      '--tonic-color-cyan_60': '#0075a5',
      '--tonic-color-cyan_50': '#0095bf',
      '--tonic-color-cyan_40': '#10b4d3',
      '--tonic-color-cyan_30': '#41d8e9',
      '--tonic-color-cyan_20': '#89f0f6',
      '--tonic-color-cyan_10': '#c3f9fc',
      '--tonic-color-gray_100': '#151515',
      '--tonic-color-gray_90': '#212121',
      '--tonic-color-gray_80': '#303030',
      '--tonic-color-gray_70': '#424242',
      '--tonic-color-gray_60': '#5e5e5e',
      '--tonic-color-gray_50': '#8a8a8a',
      '--tonic-color-gray_40': '#adadad',
      '--tonic-color-gray_30': '#c9c9c9',
      '--tonic-color-gray_20': '#e0e0e0',
      '--tonic-color-gray_10': '#f2f2f2',
      '--tonic-color-orange_50': '#ff7633',
      '--tonic-color-yellow_50': '#faba2a',
      '--tonic-color-white_emphasis': 'rgba(255, 255, 255, 1.0)',
      '--tonic-color-white_primary': 'rgba(255, 255, 255, .92)',
      '--tonic-color-white_secondary': 'rgba(255, 255, 255, .60)',
      '--tonic-color-white_tertiary': 'rgba(255, 255, 255, .47)',
      '--tonic-color-white_disabled': 'rgba(255, 255, 255, .28)',
      '--tonic-color-black_emphasis': 'rgba(0, 0, 0, 1.0)',
      '--tonic-color-black_primary': 'rgba(0, 0, 0, .92)',
      '--tonic-color-black_secondary': 'rgba(0, 0, 0, .65)',
      '--tonic-color-black_tertiary': 'rgba(0, 0, 0, .54)',
      '--tonic-color-black_disabled': 'rgba(0, 0, 0, .30)',
      '--tonic-fontFamily-base': '"Segoe UI",-apple-system,BlinkMacSystemFont,"Helvetica Neue",Helvetica,Arial,sans-serif',
      '--tonic-fontFamily-mono': '"Segoe UI Mono","SFMono-Medium","SF Mono",Menlo,Consolas,Courier,monospace',
      '--tonic-fontSize-xs': '.75rem',
      '--tonic-fontSize-sm': '.875rem',
      '--tonic-fontSize-md': '1rem',
      '--tonic-fontSize-lg': '1.125rem',
      '--tonic-fontSize-xl': '1.25rem',
      '--tonic-fontSize-2xl': '1.5rem',
      '--tonic-fontSize-3xl': '1.75rem',
      '--tonic-fontSize-4xl': '2rem',
      '--tonic-fontWeight-thin': '100',
      '--tonic-fontWeight-extralight': '200',
      '--tonic-fontWeight-light': '300',
      '--tonic-fontWeight-normal': '400',
      '--tonic-fontWeight-medium': '500',
      '--tonic-fontWeight-semibold': '600',
      '--tonic-fontWeight-bold': '700',
      '--tonic-fontWeight-extrabold': '800',
      '--tonic-fontWeight-black': '900',
      '--tonic-lineHeight-normal': 'normal',
      '--tonic-lineHeight-base': '1.5',
      '--tonic-lineHeight-xs': '1.125rem',
      '--tonic-lineHeight-sm': '1.25rem',
      '--tonic-lineHeight-md': '1.375rem',
      '--tonic-lineHeight-lg': '1.5rem',
      '--tonic-lineHeight-xl': '1.75rem',
      '--tonic-lineHeight-2xl': '2rem',
      '--tonic-lineHeight-3xl': '2.25rem',
      '--tonic-lineHeight-4xl': '2.5rem',
      '--tonic-outline-1': '.0625rem solid',
      '--tonic-outline-2': '.125rem solid',
      '--tonic-outline-3': '.1875rem solid',
      '--tonic-outline-4': '.25rem solid',
      '--tonic-outline-5': '.3125rem solid',
      '--tonic-radius-circular': '624.9375rem',
      '--tonic-radius-none': '0',
      '--tonic-radius-sm': '.1875rem',
      '--tonic-radius-md': '.375rem',
      '--tonic-radius-lg': '.75rem',
      '--tonic-shadow-none': 'none',
      '--tonic-size-1q': '.0625rem',
      '--tonic-size-2q': '.125rem',
      '--tonic-size-3q': '.1875rem',
      '--tonic-size-4q': '.25rem',
      '--tonic-size-5q': '.3125rem',
      '--tonic-size-6q': '.375rem',
      '--tonic-size-7q': '.4375rem',
      '--tonic-size-8q': '.5rem',
      '--tonic-size-9q': '.5625rem',
      '--tonic-size-10q': '.625rem',
      '--tonic-size-1h': '.125rem',
      '--tonic-size-2h': '.25rem',
      '--tonic-size-3h': '.375rem',
      '--tonic-size-4h': '.5rem',
      '--tonic-size-5h': '.625rem',
      '--tonic-size-6h': '.75rem',
      '--tonic-size-7h': '.875rem',
      '--tonic-size-8h': '1rem',
      '--tonic-size-9h': '1.125rem',
      '--tonic-size-10h': '1.25rem',
      '--tonic-size-1x': '.25rem',
      '--tonic-size-2x': '.5rem',
      '--tonic-size-3x': '.75rem',
      '--tonic-size-4x': '1rem',
      '--tonic-size-5x': '1.25rem',
      '--tonic-size-6x': '1.5rem',
      '--tonic-size-7x': '1.75rem',
      '--tonic-size-8x': '2rem',
      '--tonic-size-9x': '2.25rem',
      '--tonic-size-10x': '2.5rem',
      '--tonic-size-11x': '2.75rem',
      '--tonic-size-12x': '3rem',
      '--tonic-size-13x': '3.25rem',
      '--tonic-size-14x': '3.5rem',
      '--tonic-size-15x': '3.75rem',
      '--tonic-size-16x': '4rem',
      '--tonic-size-17x': '4.25rem',
      '--tonic-size-18x': '4.5rem',
      '--tonic-size-19x': '4.75rem',
      '--tonic-size-20x': '5rem',
      '--tonic-size-24x': '6rem',
      '--tonic-size-32x': '8rem',
      '--tonic-size-40x': '10rem',
      '--tonic-size-48x': '12rem',
      '--tonic-size-56x': '14rem',
      '--tonic-size-64x': '16rem',
      '--tonic-space-1q': '.0625rem',
      '--tonic-space-2q': '.125rem',
      '--tonic-space-3q': '.1875rem',
      '--tonic-space-4q': '.25rem',
      '--tonic-space-5q': '.3125rem',
      '--tonic-space-6q': '.375rem',
      '--tonic-space-7q': '.4375rem',
      '--tonic-space-8q': '.5rem',
      '--tonic-space-9q': '.5625rem',
      '--tonic-space-10q': '.625rem',
      '--tonic-space-1h': '.125rem',
      '--tonic-space-2h': '.25rem',
      '--tonic-space-3h': '.375rem',
      '--tonic-space-4h': '.5rem',
      '--tonic-space-5h': '.625rem',
      '--tonic-space-6h': '.75rem',
      '--tonic-space-7h': '.875rem',
      '--tonic-space-8h': '1rem',
      '--tonic-space-9h': '1.125rem',
      '--tonic-space-10h': '1.25rem',
      '--tonic-space-1x': '.25rem',
      '--tonic-space-2x': '.5rem',
      '--tonic-space-3x': '.75rem',
      '--tonic-space-4x': '1rem',
      '--tonic-space-5x': '1.25rem',
      '--tonic-space-6x': '1.5rem',
      '--tonic-space-7x': '1.75rem',
      '--tonic-space-8x': '2rem',
      '--tonic-space-9x': '2.25rem',
      '--tonic-space-10x': '2.5rem',
      '--tonic-space-11x': '2.75rem',
      '--tonic-space-12x': '3rem',
      '--tonic-space-13x': '3.25rem',
      '--tonic-space-14x': '3.5rem',
      '--tonic-space-15x': '3.75rem',
      '--tonic-space-16x': '4rem',
      '--tonic-space-17x': '4.25rem',
      '--tonic-space-18x': '4.5rem',
      '--tonic-space-19x': '4.75rem',
      '--tonic-space-20x': '5rem',
      '--tonic-space-24x': '6rem',
      '--tonic-space-32x': '8rem',
      '--tonic-space-40x': '10rem',
      '--tonic-space-48x': '12rem',
      '--tonic-space-56x': '14rem',
      '--tonic-space-64x': '16rem',
      '--tonic-zIndex-hide': '-1',
      '--tonic-zIndex-auto': 'auto',
      '--tonic-zIndex-base': '0',
      '--tonic-zIndex-dropdown': '1000',
      '--tonic-zIndex-sticky': '1100',
      '--tonic-zIndex-fixed': '1200',
      '--tonic-zIndex-overlay': '1300',
      '--tonic-zIndex-drawer': '1400',
      '--tonic-zIndex-modal': '1500',
      '--tonic-zIndex-popover': '1600',
      '--tonic-zIndex-toast': '1700',
      '--tonic-zIndex-tooltip': '1800',
    },
  };

  const style = sx({
    as: 'button',
    backgroundColor: 'blue:60',
    border: 'none',
    borderRadius: 'sm',
    color: 'white:primary',
    cursor: 'pointer',
    display: 'inline-flex',
    px: '3x',
    py: '2x',
    _focus: {
      ':not(:active)': { // or '&:focus:not(:active)'
        borderColor: 'blue:60',
        boxShadow: 'inset 0 0 0 var(--tonic-size-1q) var(--tonic-color-blue_60), inset 0 0 0 var(--tonic-size-1h) var(--tonic-color-black_emphasis)',
      },
    },
    _hover: { // or '&:hover'
      backgroundColor: 'blue:50',
    },
    _active: { // or '&:active'
      backgroundColor: 'blue:70',
    },
  })({ theme });

  expect(style).toEqual({
    as: 'button',
    backgroundColor: 'var(--tonic-color-blue_60)',
    border: 'none',
    borderRadius: 'var(--tonic-radius-sm)',
    color: 'var(--tonic-color-white_primary)',
    cursor: 'pointer',
    display: 'inline-flex',
    paddingBottom: 'var(--tonic-space-2x)',
    paddingLeft: 'var(--tonic-space-3x)',
    paddingRight: 'var(--tonic-space-3x)',
    paddingTop: 'var(--tonic-space-2x)',
    '&:focus,&[data-focus]': {
      ':not(:active)': {
        borderColor: 'var(--tonic-color-blue_60)',
        boxShadow: 'inset 0 0 0 var(--tonic-size-1q) var(--tonic-color-blue_60), inset 0 0 0 var(--tonic-size-1h) var(--tonic-color-black_emphasis)',
      },
    },
    '&:hover,&[data-hover]': {
      'backgroundColor': 'var(--tonic-color-blue_50)',
    },
    '&:active,&[data-active]': {
      backgroundColor: 'var(--tonic-color-blue_70)',
    },
  });
});

it('keeps authored container rule order and merges matching rules in sx composition', () => {
  const wide = '@container sidebar (width >= 48rem)';
  const narrow = '@container sidebar (width >= 40rem)';
  const base = { [wide]: { width: '50%', color: 'red' }, [narrow]: { width: '75%' } };

  expect(sx(base)({})).toEqual(base);
  expect(Object.keys(sx(base)({}))).toEqual([wide, narrow]);
  expect(sx([base, { [wide]: { width: '25%' } }])({})).toEqual({
    [wide]: { width: '25%', color: 'red' },
    [narrow]: { width: '75%' },
  });
});

describe('responsive values', () => {
  const breakpoints = createBreakpoints({
    values: { sm: 40, md: 48, lg: 64, xl: 80, '2xl': 96 },
    unit: 'rem',
  });
  const theme = { breakpoints };

  it.each([
    [{ width: [] }, 'width'],
    [{ width: ['100%', '50%'] }, 'width'],
    [{ width: () => ['100%', '50%'] }, 'width'],
    [{ customProperty: ['a', 'b'] }, 'customProperty'],
    [{ '&:hover': [null, { color: 'red' }] }, '&:hover'],
    [{ _hover: [null, { color: 'red' }] }, '_hover'],
    [{ _hover: () => [null, { color: 'red' }] }, '_hover'],
    [{ '&:hover': { width: ['100%', '50%'] } }, 'width'],
    [{ _hover: { width: ['100%', '50%'] } }, 'width'],
    [{ _has: { '.child': ['red', 'blue'] } }, '&:has(.child)'],
    [{ [breakpoints.gte('sm')]: { width: ['100%', '50%'] } }, 'width'],
    [[{ color: 'red' }, { width: ['100%', '50%'] }], 'width'],
  ])('rejects array property values in %p', (value, property) => {
    const resolve = () => sx(value)({ theme });
    expect(resolve).toThrow(TypeError);
    expect(resolve).toThrow(`Array values are not supported for sx property "${property}". Use named breakpoint maps or explicit queries instead.`);
  });

  it('rejects property arrays even without a theme', () => {
    expect(() => sx({ width: ['100%', '50%'] })({})).toThrow(TypeError);
  });

  it('omits nullish declarations while retaining explicit media rules', () => {
    const query = breakpoints.gte('sm');
    expect(sx({ color: null, width: undefined, [query]: { color: 'red' } })({ theme })).toEqual({
      [query]: { color: 'red' },
    });
  });

  it('accepts explicit media keys using a custom breakpoint unit', () => {
    const customBreakpoints = createBreakpoints({
      values: { sm: 40, md: 52, lg: 64 },
      unit: 'em',
    });

    expect(sx({
      width: '100%',
      [customBreakpoints.gte('sm')]: { width: '50%' },
      [customBreakpoints.gte('md')]: { width: '25%' },
    })({ theme: { breakpoints: customBreakpoints } })).toEqual({
      width: '100%',
      '@media (width >= 40em)': { width: '50%' },
      '@media (width >= 52em)': { width: '25%' },
    });
  });

  it('accepts computed nested media keys from every helper', () => {
    const style = sx({
      [breakpoints.gte('sm')]: { color: 'red' },
      [breakpoints.lt('sm')]: { color: 'blue' },
      [breakpoints.between('sm', 'lg')]: { color: 'green' },
      [breakpoints.only('md')]: { color: 'black' },
    })({ theme });

    expect(style).toEqual({
      '@media (width >= 40rem)': { color: 'red' },
      '@media (width < 40rem)': { color: 'blue' },
      '@media (40rem <= width < 64rem)': { color: 'green' },
      '@media (48rem <= width < 64rem)': { color: 'black' },
    });
  });

  it.each([
    [undefined, '50%', '50%'],
    ['75%', '75%', '50%'],
  ])('merges explicit queries in composition order (explicit width: %s)', (explicitWidth, widthFirst, explicitFirst) => {
    const query = breakpoints.gte('sm');
    const widthRule = Object.freeze({ width: '50%' });
    const explicitRule = Object.freeze({
      color: 'red',
      ...(explicitWidth === undefined ? {} : { width: explicitWidth }),
    });

    expect(sx([{ [query]: widthRule }, { [query]: explicitRule }])({ theme })).toEqual({
      [query]: { width: widthFirst, color: 'red' },
    });
    expect(sx([{ [query]: explicitRule }, { [query]: widthRule }])({ theme })).toEqual({
      [query]: { width: explicitFirst, color: 'red' },
    });
    expect(widthRule).toEqual({ width: '50%' });
    expect(explicitRule).toEqual({
      color: 'red',
      ...(explicitWidth === undefined ? {} : { width: explicitWidth }),
    });
  });

  it('preserves authored order when declarations use aliases for the same property', () => {
    const query = breakpoints.gte('sm');

    expect(sx([{ [query]: { width: '50%' } }, { [query]: { w: '75%', width: '80%' } }])({ theme })).toEqual({
      [query]: { width: '80%' },
    });
    expect(sx([{ [query]: { width: '75%', w: '80%' } }, { [query]: { width: '50%' } }])({ theme })).toEqual({
      [query]: { width: '50%' },
    });
  });

  it('merges nested declarations within the same explicit media rule', () => {
    const query = breakpoints.gte('sm');
    const hover = { '&:hover': { color: 'green' } };
    const rule = { '&:hover': { color: 'red', backgroundColor: 'blue' } };

    expect(sx([{ [query]: hover }, { [query]: rule }])({ theme })).toEqual({
      [query]: { '&:hover': { color: 'red', backgroundColor: 'blue' } },
    });
    expect(sx([{ [query]: rule }, { [query]: hover }])({ theme })).toEqual({
      [query]: { '&:hover': { color: 'green', backgroundColor: 'blue' } },
    });
  });

  it('resolves callback-derived nested rules and forwards color mode', () => {
    const query = breakpoints.gte('sm');
    const colors = { text: { _light: 'black', _dark: 'white' } };
    const style = sx({
      [query]: currentTheme => ({
        '&:hover': { color: () => 'text', width: currentTheme.breakpoints.values.md },
      }),
    })({ theme: { breakpoints, color: colors }, __colorMode: 'dark' });
    expect(style).toEqual({ [query]: { '&:hover': { color: 'white', width: 48 } } });
  });

  it('emits a base declaration and a named media query', () => {
    expect(sx({ width: { _: '100%', sm: '50%' } })({ theme })).toEqual({
      width: '100%',
      [theme.breakpoints.gte('sm')]: { width: '50%' },
    });
  });
});

describe('array composition', () => {
  const breakpoints = createBreakpoints({ values: { sm: 0, md: 600, lg: 900 }, unit: 'px' });
  const theme = { breakpoints };

  it('merges explicit rules across composed items in their authored order', () => {
    const sm = breakpoints.gte('sm');
    const md = breakpoints.gte('md');
    const result = sx([
      { [md]: { color: 'red' } },
      { [sm]: { width: '50%' }, [md]: { width: '100%' } },
    ])({ theme });

    expect(Object.keys(result)).toEqual([md, sm]);
    expect(result[sm]).toEqual({ width: '50%' });
    expect(result[md]).toEqual({ color: 'red', width: '100%' });
  });

  it.each([
    ['@media (width >= 600px)', '@media (width >= 0px)'],
    ['@container sidebar (width >= 600px)', '@container sidebar (width >= 0px)'],
  ])('keeps the first position of a repeated query while merging declarations: %s', (wide, narrow) => {
    const result = sx([
      { [wide]: { width: '75%', color: 'red' } },
      { [narrow]: { width: '50%' } },
      { [wide]: { width: '100%' } },
    ])({});
    expect(Object.entries(result)).toEqual([
      [wide, { width: '100%', color: 'red' }],
      [narrow, { width: '50%' }],
    ]);
  });

  it('keeps explicit media rules in their authored slots', () => {
    const sm = breakpoints.gte('sm');
    const md = breakpoints.gte('md');
    const lg = breakpoints.gte('lg');
    const result = sx([
      { [md]: { color: 'red' } },
      { [lg]: { width: '50%' } },
      { [sm]: { width: '25%' } },
    ])({ theme });

    expect(Object.keys(result)).toEqual([md, lg, sm]);
  });

  it('composes nested arrays and theme functions, including a function returning an array', () => {
    const colors = { primary: 'red', secondary: 'blue' };
    const result = sx((currentTheme) => [
      null,
      { color: 'primary' },
      [{ color: 'secondary' }, { [currentTheme.breakpoints.gte('sm')]: { color: 'primary' } }],
    ])({ theme: { breakpoints, color: colors } });

    expect(result).toEqual({
      color: 'blue',
      [breakpoints.gte('sm')]: { color: 'red' },
    });
  });

  // A later array item overrides an earlier one's individual declarations,
  // not the whole value at that key. For a flat property this was already
  // correct (a last-write-wins overwrite). For a NESTED rule (a
  // pseudo-selector, a media query, ...), the array reduce used to do the
  // same flat overwrite on the whole nested object -- silently discarding
  // every declaration the earlier item made under that key, not just the
  // one the later item actually redeclared. This describe block guards the
  // fix: two array items touching the SAME nested selector must compose
  // their own declarations, not replace one another wholesale.
  it('overrides a flat property, later item wins', () => {
    const style = sx([{ color: 'red' }, { color: 'blue' }])({});
    expect(style).toEqual({ color: 'blue' });
  });

  it('composes two array items that both declare the same nested selector, per declaration', () => {
    const style = sx([
      { '&:hover': { backgroundColor: 'red', color: 'blue' } },
      { '&:hover': { backgroundColor: 'green' } },
    ])({});
    expect(style).toEqual({
      '&:hover': { backgroundColor: 'green', color: 'blue' },
    });
  });

  it('composes three array items on the same nested selector, later declarations win per property', () => {
    const style = sx([
      { '&:hover': { a: 1, b: 1 } },
      { '&:hover': { b: 2, c: 2 } },
      { '&:hover': { c: 3 } },
    ])({});
    expect(style).toEqual({ '&:hover': { a: 1, b: 2, c: 3 } });
  });

  it('recurses through multiple levels of nesting (a media query wrapping a pseudo-selector)', () => {
    const style = sx([
      { '@media (min-width: 320px)': { '&:hover': { color: 'red', background: 'x' } } },
      { '@media (min-width: 320px)': { '&:hover': { color: 'blue' } } },
    ])({});
    expect(style).toEqual({
      '@media (min-width: 320px)': { '&:hover': { color: 'blue', background: 'x' } },
    });
  });

  it('replaces outright, not merges, when a later item is not a plain object at the same key', () => {
    const objectThenScalar = sx([
      { '&:hover': { color: 'red' } },
      { '&:hover': 'inherit' },
    ])({});
    expect(objectThenScalar).toEqual({ '&:hover': 'inherit' });

    const scalarThenObject = sx([
      { '&:hover': 'inherit' },
      { '&:hover': { color: 'red' } },
    ])({});
    expect(scalarThenObject).toEqual({ '&:hover': { color: 'red' } });
  });
});

describe('object-form responsive values', () => {
  const breakpoints = createBreakpoints({
    values: { sm: 320, md: 744, lg: 1440 },
    unit: 'px',
  });

  const theme = {
    color: { 'red:50': '#f24c4f', 'blue:50': '#578aef', 'green:50': '#00a94f' },
    breakpoints,
  };

  it('resolves a `{ _, sm, md, lg }` object into base value + per-breakpoint media queries', () => {
    const style = sx({
      color: { _: 'red:50', sm: 'blue:50', md: 'green:50' },
    })({ theme });

    expect(style).toEqual({
      color: '#f24c4f', // red:50
      '@media (width >= 320px)': { color: '#578aef' }, // blue:50
      '@media (width >= 744px)': { color: '#00a94f' }, // green:50
    });
  });

  it('treats `base` the same as `_` for the unconditional value', () => {
    const style = sx({
      color: { base: 'red:50', lg: 'blue:50' },
    })({ theme });

    expect(style).toEqual({
      color: '#f24c4f', // red:50
      '@media (width >= 1440px)': { color: '#578aef' }, // blue:50
    });
  });

  it('supports a per-breakpoint value that is itself a function of theme', () => {
    const style = sx({
      color: { _: 'red:50', md: (t) => t.color['blue:50'] },
    })({ theme });

    expect(style).toEqual({
      color: '#f24c4f', // red:50
      '@media (width >= 744px)': { color: '#578aef' }, // blue:50, function already returned the resolved hex
    });
  });

  it('does not misidentify a nested-selector style object as a responsive object', () => {
    // `&:hover`'s inner object has a `color` key -- not a `_`/`base`
    // sentinel or a named breakpoint alias -- so it must pass through
    // untouched for the normal nested-selector recursion to handle.
    const style = sx({
      '&:hover': { color: 'red:50' },
    })({ theme });

    expect(style).toEqual({
      '&:hover': { color: '#f24c4f' }, // red:50, resolved by the nested-selector recursion
    });
  });

  it('drops a nullish per-breakpoint value without emitting an empty rule', () => {
    const style = sx({
      color: { _: 'red:50', sm: undefined, md: 'green:50' },
    })({ theme });

    expect(style).toEqual({
      color: '#f24c4f', // red:50
      '@media (width >= 744px)': { color: '#00a94f' }, // green:50
    });
  });

  it('emits media queries in ascending breakpoint order regardless of authoring key order', () => {
    // Authored out of order (`lg` before `sm`) -- if emitted in this literal
    // insertion order, a viewport >= 1440px would match BOTH queries and the
    // `sm` rule (emitted last) would incorrectly win the cascade over `lg`.
    const style = sx({
      color: { lg: 'blue:50', sm: 'red:50' },
    })({ theme });

    const keys = Object.keys(style);
    expect(keys).toEqual([
      '@media (width >= 320px)', // sm
      '@media (width >= 1440px)', // lg
    ]);
    expect(style).toEqual({
      '@media (width >= 320px)': { color: '#f24c4f' }, // red:50
      '@media (width >= 1440px)': { color: '#578aef' }, // blue:50
    });
  });

  it('orders thresholds numerically across declarations and accepts zero and 2xl', () => {
    const customTheme = {
      ...theme,
      breakpoints: createBreakpoints({
        values: { sm: 10.125, md: 10.5, lg: 0, '2xl': 20 },
        unit: 'em',
      }),
    };
    const style = sx({
      width: { md: '30%', sm: '20%', lg: '0%', xs: '10%', base: '100%' },
      height: { '2xl': '80%', sm: '40%' },
    })({ theme: customTheme });
    expect(Object.keys(style)).toEqual([
      'width',
      '@media (width >= 0em)',
      '@media (width >= 10.125em)',
      '@media (width >= 10.5em)',
      '@media (width >= 20em)',
    ]);
    expect(style).toEqual({
      width: '100%',
      '@media (width >= 0em)': { width: '0%' },
      '@media (width >= 10.125em)': { width: '20%', height: '40%' },
      '@media (width >= 10.5em)': { width: '30%' },
      '@media (width >= 20em)': { height: '80%' },
    });
  });

  it('merges breakpoints with equal widths without dropping later queries', () => {
    const equalTheme = {
      ...theme,
      breakpoints: createBreakpoints({ values: { sm: 10, md: 10, lg: 20 }, unit: 'em' }),
    };
    const style = sx({ width: { lg: '40%', sm: '20%', md: '30%' } })({ theme: equalTheme });
    expect(Object.keys(style)).toEqual(['@media (width >= 10em)', '@media (width >= 20em)']);
    expect(style).toEqual({
      '@media (width >= 10em)': { width: '30%' },
      '@media (width >= 20em)': { width: '40%' },
    });
  });

  it('ignores obsolete and unconfigured names, including when there is no theme', () => {
    expect(sx({ width: { xs: '10px' }, height: { _: '20px', lg: '30px' } })({})).toEqual({
      height: '20px',
    });
    const emptyTheme = { ...theme, breakpoints: createBreakpoints({ values: {} }) };
    expect(sx({ width: { xs: '10px', sm: '20px' } })({ theme: emptyTheme })).toEqual({});
  });

  it('resolves callbacks in declarations, maps and nested rules without mutating input', () => {
    const values = Object.freeze({ _: () => 'red:50', sm: t => t.color['blue:50'] });
    const input = Object.freeze({
      color: () => values,
      '&:hover': Object.freeze({ color: { base: 'green:50', md: () => 'red:50' } }),
    });
    expect(sx(input)({ theme })).toEqual({
      color: '#f24c4f',
      '@media (width >= 320px)': { color: '#578aef' },
      '&:hover': {
        color: '#00a94f',
        '@media (width >= 744px)': { color: '#f24c4f' },
      },
    });
    expect(input.color()).toBe(values);
  });

  it('resolves callbacks expanded by functional pseudo selectors', () => {
    expect(sx({ _has: { '.child': t => ({ color: t.color['red:50'] }) } })({ theme })).toEqual({
      '&:has(.child)': { color: '#f24c4f' },
    });
  });

  it('preserves explicit rule bodies, selector order and dark token resolution', () => {
    const modeTheme = { ...theme, color: { dynamic: { _light: 'black', _dark: 'white' } } };
    const style = sx({
      '@container sidebar (width >= 20rem)': { display: 'grid', color: 'dynamic' },
      '@media (prefers-reduced-motion)': { display: 'block' },
      '& svg': { color: 'dynamic' },
      containerType: 'inline-size',
      containerName: 'sidebar',
    })({ theme: modeTheme, __colorMode: 'dark' });
    expect(Object.keys(style)).toEqual([
      '@container sidebar (width >= 20rem)',
      '@media (prefers-reduced-motion)',
      '& svg',
      'containerType',
      'containerName',
    ]);
    expect(style).toEqual({
      '@container sidebar (width >= 20rem)': { display: 'grid', color: 'white' },
      '@media (prefers-reduced-motion)': { display: 'block' },
      '& svg': { color: 'white' },
      containerType: 'inline-size',
      containerName: 'sidebar',
    });
  });

  it('resolves container helper keys in whole-style and nested theme callbacks', () => {
    const queryTheme = { ...theme, containerQueries: createContainerQueries(breakpoints) };
    const sidebar = queryTheme.containerQueries('sidebar');
    const style = sx(t => ({
      containerType: 'inline-size',
      containerName: 'sidebar',
      [t.containerQueries('sidebar').gte('18.75px')]: {
        display: 'grid',
        '&:hover': { color: 'red:50' },
      },
      [sidebar.between('20px', '40px')]: { width: '50%' },
    }))({ theme: queryTheme });
    expect(style).toEqual({
      containerType: 'inline-size',
      containerName: 'sidebar',
      '@container sidebar (width >= 18.75px)': {
        display: 'grid',
        '&:hover': { color: '#f24c4f' },
      },
      '@container sidebar (20px <= width < 40px)': { width: '50%' },
    });
  });

  it('retains explicit query order when a query was first generated implicitly', () => {
    const sm = breakpoints.gte('sm');
    const md = breakpoints.gte('md');
    const container = '@container sidebar (width >= 20rem)';
    const style = sx([
      { width: { md: '80%', sm: '40%' } },
      { [container]: { display: 'grid' } },
      { [sm]: { width: '50%', color: 'red' } },
    ])({ theme });
    expect(Object.keys(style)).toEqual([container, sm, md]);
    expect(style[sm]).toEqual({ width: '50%', color: 'red' });
    expect(style[md]).toEqual({ width: '80%' });
  });

  it('merges implicit and explicit rules in either author order, including aliases', () => {
    const media = breakpoints.gte('sm');
    const explicit = { [media]: { width: '50%', color: 'red' } };
    const implicit = { w: { sm: '75%' } };
    expect(sx([explicit, implicit])({ theme })[media]).toEqual({ width: '75%', color: 'red' });
    expect(sx([implicit, explicit])({ theme })[media]).toEqual({ width: '50%', color: 'red' });
  });

  it('rejects property arrays in direct, callback, nested, pseudo and map forms', () => {
    const invalid = [
      [{ width: ['100%', '50%'] }, /width/],
      [{ width: () => ['100%', '50%'] }, /width/],
      [{ '&:hover': { width: ['100%', '50%'] } }, /width/],
      [{ _hover: [{ color: 'red' }] }, /_hover/],
      [{ _has: { '.child': () => [{ color: 'red' }] } }, /has/],
      [{ width: { sm: ['50%'] } }, /width/],
      [{ width: { base: () => ['100%'] } }, /width/],
    ];
    for (const [input, property] of invalid) {
      expect(() => sx(input)({ theme })).toThrow(property);
    }
  });
});
