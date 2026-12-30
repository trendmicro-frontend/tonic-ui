import { render } from '@tonic-ui/react/test-utils/render';
import { Button, ButtonGroup, Spinner, TonicProvider, createTheme } from '@tonic-ui/react/src';
import userEvent from '@testing-library/user-event';
import React from 'react';

describe('Button', () => {
  it('skips unavailable actions and activates the enabled override once per key', async () => {
    const user = userEvent.setup();
    const activate = jest.fn();
    const unavailable = jest.fn();
    const { getByRole } = render(
      <ButtonGroup layout="separate" disabled>
        <Button onClick={unavailable}>Previous</Button>
        <Button aria-busy onClick={unavailable}>
          Save<Spinner aria-hidden size="xs" />
        </Button>
        <Button disabled={false} onClick={activate}>Next</Button>
      </ButtonGroup>
    );
    const saving = getByRole('button', { name: 'Save', busy: true });
    expect(saving.lastChild).toHaveAttribute('role', 'progressbar');
    await user.click(saving);
    await user.tab();
    expect(getByRole('button', { name: 'Next' })).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(activate).toHaveBeenCalledTimes(1);
    await user.keyboard(' ');
    expect(activate).toHaveBeenCalledTimes(2);
    expect(unavailable).not.toHaveBeenCalled();
  });
  it.each([
    ['solid', 'primary', 'primary', 'primary'],
    ['neutral', 'default', 'secondary', 'tertiary'],
    ['outline', 'secondary', 'subtle', 'subtle'],
  ])('styles %s like %s alone and in a group', (variant, alias, standalone, grouped) => {
    const { getByRole } = render(
      <>
        <Button variant={variant}>New</Button>
        <Button variant={alias}>Existing</Button>
        <ButtonGroup variant={variant}>
          <Button>Inherited</Button>
          <Button variant="solid">Override</Button>
        </ButtonGroup>
      </>
    );
    const expectFill = (name, fill) => {
      expect(getByRole('button', { name })).toHaveStyleRule('background-color', `var(--tonic-color-foreground-${fill}-enabled)`);
    };
    expectFill('New', standalone);
    expectFill('Existing', standalone);
    expectFill('Inherited', grouped);
    expectFill('Override', 'primary');
  });

  describe('variants', () => {
    const variants = ['default', 'primary', 'emphasis', 'secondary', 'ghost'];
    const sizes = ['sm', 'md', 'lg'];

    variants.forEach((variant) => {
      sizes.forEach((size) => {
        it(`should render ${variant} variant with ${size} size`, () => {
          const { asFragment, getByRole } = render(
            <Button variant={variant} size={size}>
              Button
            </Button>
          );
          const outlined = variant === 'secondary';
          const padding = outlined ? 'calc(var(--tonic-space-3x) - var(--tonic-borderWidth-1))' : 'var(--tonic-space-3x)';
          expect(getByRole('button')).toHaveStyleRule('border-width', outlined ? 'var(--tonic-borderWidth-1)' : '0');
          expect(getByRole('button')).toHaveStyleRule('padding-left', padding);
          expect(getByRole('button')).toHaveStyleRule('padding-right', padding);
          expect(asFragment()).toMatchSnapshot();
        });
      });
    });
  });

  it('allows horizontal padding overrides', () => {
    const { getByRole } = render(<Button px="4x">Button</Button>);
    expect(getByRole('button')).toHaveStyleRule('padding-left', 'var(--tonic-space-4x)');
    expect(getByRole('button')).toHaveStyleRule('padding-right', 'var(--tonic-space-4x)');
  });

  it.each([true, false])('preserves percentage padding with useCSSVariables=%s', (useCSSVariables) => {
    const theme = createTheme({ space: { '3x': '5%' }, borderWidth: { 1: '1px' } });
    const { getByRole } = render(
      <TonicProvider theme={theme} useCSSVariables={useCSSVariables}>
        <Button variant="outline">Button</Button>
      </TonicProvider>
    );
    const padding = useCSSVariables ? 'calc(var(--tonic-space-3x) - var(--tonic-borderWidth-1))' : 'calc(5% - 1px)';
    expect(getByRole('button')).toHaveStyleRule('padding-left', padding);
    expect(getByRole('button')).toHaveStyleRule('padding-right', padding);
  });

  it('uses space for padding and the same width token for the border and adjustment', () => {
    const theme = {
      space: { '3x': '24px' },
      size: { '3x': '40px' },
      border: { 1: '7px dashed' },
    };
    const { getByRole } = render(
      <TonicProvider theme={theme}>
        <Button variant="secondary">Button</Button>
      </TonicProvider>
    );
    const button = getByRole('button');
    expect(button).toHaveStyleRule('border-style', 'solid');
    expect(button).toHaveStyleRule('border-width', '.0625rem');
    expect(button).toHaveStyleRule('padding-left', 'calc(24px - .0625rem)');
    expect(button).toHaveStyleRule('padding-right', 'calc(24px - .0625rem)');
  });

  it('treats a resolved quarter-millimeter width as CSS, not another size token', () => {
    const theme = { space: { '3x': '24px' }, borderWidth: { 1: '2q' }, size: { '2q': '4px' } };
    const { getByRole } = render(
      <TonicProvider theme={theme}>
        <Button variant="outline">Button</Button>
      </TonicProvider>
    );
    const button = getByRole('button');
    expect(button).toHaveStyleRule('border-width', '2q');
    expect(button).toHaveStyleRule('padding-left', 'calc(24px - 2q)');
  });

  it.each([
    ['light', '2px'],
    ['dark', '3px'],
  ])('uses the %s numeric width for both border and padding with CSS variables', (mode, width) => {
    const theme = createTheme({ borderWidth: { 1: { _light: 2, _dark: 3 } } });
    const { getByRole } = render(
      <TonicProvider theme={theme} useCSSVariables colorMode={{ value: mode }}>
        <Button variant="outline">Button</Button>
      </TonicProvider>
    );
    const button = getByRole('button');
    expect(button).toHaveStyleRule('border-width', width);
    expect(button).toHaveStyleRule('padding-left', `calc(var(--tonic-space-3x) - ${width})`);
  });

  it.each([true, false])('uses a light-only border token in dark mode with useCSSVariables=%s', (useCSSVariables) => {
    const theme = { space: { '3x': '24px' }, borderWidth: { 1: { _light: '2px' } } };
    const { getByRole } = render(
      <TonicProvider theme={theme} useCSSVariables={useCSSVariables} colorMode={{ value: 'dark' }}>
        <Button variant="outline">Button</Button>
      </TonicProvider>
    );
    const button = getByRole('button');
    expect(button).toHaveStyleRule('border-width', '2px');
    const spacing = useCSSVariables ? 'var(--tonic-space-3x)' : '24px';
    expect(button).toHaveStyleRule('padding-left', `calc(${spacing} - 2px)`);
  });

  it('still resolves a borderWidth style prop from the sizes scale', () => {
    const { getByRole } = render(<Button borderWidth="2q">Button</Button>);
    expect(getByRole('button')).toHaveStyleRule('border-width', 'var(--tonic-size-2q)');
  });

  describe('states', () => {
    it('should render disabled state', () => {
      const { asFragment } = render(
        <Button variant="primary" disabled>
          Disabled Button
        </Button>
      );
      expect(asFragment()).toMatchSnapshot();
    });

    it('should render selected state', () => {
      const { asFragment } = render(
        <Button variant="primary" selected>
          Selected Button
        </Button>
      );
      expect(asFragment()).toMatchSnapshot();
    });
  });
});
