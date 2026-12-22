import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { render } from '@tonic-ui/react/test-utils/render';
import { testA11y } from '@tonic-ui/react/test-utils/accessibility';
import { Input, InputGroup, InputGroupAppend, InputGroupPrepend, TonicProvider, createTheme } from '@tonic-ui/react/src';
import React from 'react';

describe('Input', () => {
  it.each([
    ['outline', 'calc(2px * -1)'],
    ['filled', 'calc(2px * -1)'],
    ['flush', '0'],
    ['unstyled', '0'],
  ])('overlaps only the shared side borders of %s groups', (variant, overlap) => {
    const theme = createTheme({ borderWidth: { 1: 2 } });
    render(
      <TonicProvider theme={theme} useCSSVariables>
        <InputGroup variant={variant}>
          <InputGroupPrepend>Before</InputGroupPrepend>
          <Input />
          <InputGroupAppend>After</InputGroupAppend>
        </InputGroup>
      </TonicProvider>
    );
    expect(screen.getByText('Before')).toHaveStyleRule('margin-right', overlap);
    expect(screen.getByText('After')).toHaveStyleRule('margin-left', overlap);
  });

  it('should render correctly', async () => {
    const sizes = ['sm', 'md', 'lg'];
    const variants = ['outline', 'filled', 'flush', 'unstyled'];
    const renderOptions = {};
    const { container } = render((
      <>
        {sizes.map(size => (
          variants.map(variant => (
            <Input
              data-testid={`input-${size}-${variant}`}
              key={`input-${size}-${variant}`}
              size={size}
              variant={variant}
            />
          ))
        ))}
      </>
    ), renderOptions);

    expect(container).toMatchSnapshot();

    await testA11y(container, {
      axeOptions: {
        rules: {
          label: { enabled: false },
        },
      },
    });
  });

  it('should render correctly with disabled attribute', () => {
    render(
      <Input data-testid="input" disabled />
    );
    const input = screen.getByTestId('input');
    expect(input).toHaveAttribute('aria-disabled', 'true');
  });

  it('should render correctly with error attributes', () => {
    render(
      <Input data-testid="input" error />
    );
    const input = screen.getByTestId('input');
    expect(input).toHaveAttribute('aria-invalid', 'true');
  });

  it('should render correctly with readonly attributes', () => {
    render(
      <Input data-testid="input" readOnly />
    );
    const input = screen.getByTestId('input');
    expect(input).toHaveAttribute('aria-readonly', 'true');
  });

  it('should render correctly with required attributes', () => {
    render(
      <Input data-testid="input" required />
    );
    const input = screen.getByTestId('input');
    expect(input).toHaveAttribute('aria-required', 'true');
  });

  it('should call the onChange function', async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();
    render(
      <Input data-testid="input" onChange={onChange} />
    );
    const input = screen.getByTestId('input');
    await user.type(input, 'hello');
    expect(onChange).toHaveBeenCalled();
    expect(input).toHaveDisplayValue('hello');
  });

  it('should match the border color', async () => {
    const user = userEvent.setup();
    render(
      <Input data-testid="input" />
    );
    const input = screen.getByTestId('input');
    const defaultBorderColor = 'var(--tonic-color-border-interactive-primary-enabled)';
    const focusBorderColor = 'var(--tonic-color-border-interactive-primary-focused)';
    const hoverBorderColor = 'var(--tonic-color-border-interactive-primary-hovered)';

    expect(input).toBeValid();
    expect(document.body).toHaveFocus();

    await user.unhover(input);
    expect(input).toHaveStyleRule('border-color', defaultBorderColor);

    await user.hover(input);
    // XXX: Have to use `[data-hover]` to pass the assertion test
    expect(input).toHaveStyleRule('border-color', hoverBorderColor, { target: '[data-hover]' });

    await user.click(input);
    await user.unhover(input);
    expect(input).toHaveFocus();
    expect(input).toHaveStyleRule('border-color', focusBorderColor, { target: ':focus' });
  });
});
