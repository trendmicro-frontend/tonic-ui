import { createBreakpoints } from '@tonic-ui/utils/internal';
import system from '../system';
import sx from '../sx';

const theme = {
  breakpoints: createBreakpoints({ values: { md: 48 }, unit: 'rem' }),
  border: {
    1: { borderStyle: 'solid', borderWidth: '1q' },
    2: { borderStyle: 'solid', borderWidth: '2q' },
    components: { panel: { borderColor: 'accent', borderStyle: 'dotted', borderWidth: '2q' } },
    legacy: '3px double red',
  },
  outline: {
    focus: { outlineStyle: 'solid', outlineWidth: '1q', outlineColor: 'accent', outlineOffset: 'gap' },
  },
  color: { accent: 'red' },
  size: { '1q': '1px', '2q': '2px' },
  space: { gap: '4px' },
};

const flat = props => system({ theme, ...props });
const nested = props => sx(props)({ theme });

describe.each([['flat props', flat], ['sx', nested]])('%s composite tokens', (_, resolve) => {
  it('resolves semantic colors, widths, offsets, axes and logical edges', () => {
    expect(resolve({ borderX: 1, borderBlockEnd: 'components.panel', outline: 'focus' })).toEqual({
      borderLeftStyle: 'solid', borderLeftWidth: '1px',
      borderRightStyle: 'solid', borderRightWidth: '1px',
      borderBlockEndStyle: 'dotted', borderBlockEndWidth: '2px', borderBlockEndColor: 'red',
      outlineStyle: 'solid', outlineWidth: '1px', outlineColor: 'red', outlineOffset: '4px',
    });
  });

  it('keeps explicit longhands in both orders at each breakpoint', () => {
    const shorthand = { border: { _: 1, md: 2 }, borderTop: 1, outline: 'focus' };
    const overrides = { borderStyle: { _: 'dashed', md: 'double' }, borderTopWidth: '2q', outlineOffset: 0 };
    for (const props of [{ ...shorthand, ...overrides }, { ...overrides, ...shorthand }]) {
      expect(resolve(props)).toMatchObject({
        borderStyle: 'dashed', borderWidth: '1px', borderTopWidth: '2px', outlineOffset: 0,
        [theme.breakpoints.gte('md')]: { borderStyle: 'double', borderWidth: '2px' },
      });
    }
  });

  it('does not reorder an unrelated CSS reset when expanding an outline', () => {
    const result = resolve({ borderStyle: 'solid', border: 'none', outlineStyle: 'dashed', outline: 'focus' });
    expect(Object.keys(result).filter(key => key.startsWith('border'))).toEqual(['borderStyle', 'border']);
    expect(result.outlineStyle).toBe('dashed');
  });

  it('preserves base shorthand order when a breakpoint uses a composite', () => {
    const result = resolve({ borderStyle: 'dashed', border: { _: '2px solid red', md: 1 } });
    expect(Object.keys(result).slice(0, 2)).toEqual(['borderStyle', 'border']);
    expect(result[theme.breakpoints.gte('md')]).toEqual({ borderStyle: 'solid', borderWidth: '1px' });
  });

  it('preserves CSS strings, legacy tokens and resets', () => {
    const props = { border: 'legacy', outline: '2px solid blue', borderTop: 0, borderRight: 'none' };
    expect(resolve(props)).toEqual({ ...props, border: '3px double red' });
  });
});

test('resolves a responsive callback once before applying longhand precedence', () => {
  const md = jest.fn(() => 1);
  const result = nested({ borderStyle: { md: 'dashed' }, border: { md } });
  expect(result[theme.breakpoints.gte('md')]).toEqual({ borderStyle: 'dashed', borderWidth: '1px' });
  expect(md).toHaveBeenCalledTimes(1);
});
test('later sx layers override earlier longhands, including nested selectors', () => {
  expect(nested([{ '&:hover': { borderStyle: 'dashed' } }, { '&:hover': { border: 1 } }]))
    .toEqual({ '&:hover': { borderStyle: 'solid', borderWidth: '1px' } });
});

test.each([false, true])('resolves dedicated widths before size with CSS variables=%s', useCSSVariables => {
  const custom = {
    ...theme,
    useCSSVariables,
    cssVariablePrefix: 'app',
    borderWidth: { '1q': '3px', edge: { thin: '2px' }, '2px': '9px', 0: '8px' },
    outlineWidth: { '1q': '4px', edge: { _dark: 2, _light: 3 } },
    size: { ...theme.size, none: '5px', '2px': '7px' },
    cssVariables: {
      '--app-borderWidth-1q': '3px',
      '--app-borderWidth-edge-thin': '2px',
      '--app-outlineWidth-1q': '4px',
      '--app-size-2q': '2px',
    },
  };
  const resolve = props => system({ theme: custom, __colorMode: 'dark', ...props });
  expect(resolve({ borderInlineStart: 1, outline: 'focus' })).toMatchObject({
    borderInlineStartWidth: useCSSVariables ? 'var(--app-borderWidth-1q)' : '3px',
    outlineWidth: useCSSVariables ? 'var(--app-outlineWidth-1q)' : '4px',
  });
  expect(resolve({ borderBlockWidth: 'edge.thin', borderLeftWidth: '2q', outlineWidth: 'edge' })).toEqual({
    borderBlockWidth: useCSSVariables ? 'var(--app-borderWidth-edge-thin)' : '2px',
    borderLeftWidth: useCSSVariables ? 'var(--app-size-2q)' : '2px',
    outlineWidth: '2px',
  });
  expect(resolve({ borderWidth: 0, outlineWidth: '0', borderRightWidth: '2px' }))
    .toEqual({ borderWidth: 0, outlineWidth: '0', borderRightWidth: '2px' });
  expect(resolve({ borderWidth: 'none', outlineWidth: 'none' })).toEqual({});
});

test('uses the width variable, not the composite key as a CSS value', () => {
  const variables = { ...theme, useCSSVariables: true, cssVariablePrefix: 'local', cssVariables: { '--local-size-1q': '1px' } };
  expect(sx({ border: 1 })({ theme: variables })).toEqual({ borderStyle: 'solid', borderWidth: 'var(--local-size-1q)' });
});
