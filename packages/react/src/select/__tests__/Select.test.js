import { render } from '@tonic-ui/react/test-utils/render';
import { Option, OptionGroup, Select, TonicProvider, createTheme } from '@tonic-ui/react/src';
import React from 'react';

describe('Select', () => {
  it('keeps options and group labels in the disabled text color for multiple selection', () => {
    const theme = createTheme({
      color: { text: { primary: { _dark: 'ivory' }, disabled: { _dark: 'silver' } } },
    });
    const { getByRole } = render(
      <TonicProvider theme={theme} colorMode={{ value: 'dark' }} useCSSVariables={false}>
        <Select multiple disabled defaultValue={['apple']}>
          <OptionGroup label="Fruit">
            <Option value="apple">Apple</Option>
          </OptionGroup>
        </Select>
      </TonicProvider>
    );

    const select = getByRole('listbox');
    expect(select).toBeDisabled();
    expect(select).toHaveStyleRule('color', 'silver', { target: /:disabled$/ });
    expect(select).toHaveStyleRule('color', 'inherit', { target: /:disabled option$/ });
    expect(select).toHaveStyleRule('color', 'inherit', { target: /:disabled optgroup$/ });
  });

  it('uses the active mode for custom text, option and border colors without CSS variables', () => {
    const theme = createTheme({
      color: {
        text: { primary: { _dark: 'ivory' } },
        background: { highest: { _dark: 'navy' } },
        foreground: { secondary: { enabled: { _dark: 'teal' } } },
        border: { interactive: { primary: { enabled: { _dark: 'silver' }, focused: { _dark: 'cyan' } } } },
      },
    });
    const { getByRole } = render(
      <TonicProvider theme={theme} colorMode={{ value: 'dark' }} useCSSVariables={false}>
        <Select variant="filled">
          <OptionGroup label="Fruit">
            <Option>Apple</Option>
          </OptionGroup>
        </Select>
      </TonicProvider>
    );

    const select = getByRole('combobox');
    expect(select).toHaveStyleRule('color', 'ivory');
    expect(select).toHaveStyleRule('background-color', 'teal');
    expect(getByRole('option')).toHaveStyleRule('background-color', 'navy');
    expect(getByRole('group')).toHaveStyleRule('background-color', 'navy');
    expect(getByRole('group')).toHaveStyleRule('color', 'ivory');
    expect(getByRole('option')).toHaveStyleRule('color', 'ivory');
    expect(select).toHaveStyleRule('border-color', 'silver');
    expect(select).toHaveStyleRule('border-color', 'cyan', { target: ':focus' });
  });

  it('keeps independent state colors when the theme uses a custom CSS variable prefix', () => {
    const theme = createTheme({ cssVariables: { prefix: 'picker' } });
    const { getByRole } = render(
      <TonicProvider theme={theme} useCSSVariables>
        <Select />
      </TonicProvider>
    );

    const select = getByRole('combobox');
    expect(select).toHaveStyleRule('border-color', 'var(--picker-color-border-interactive-primary-hovered)', { target: '[data-hover]' });
    expect(select).toHaveStyleRule('border-color', 'var(--picker-color-border-interactive-primary-disabled)', { target: /:disabled$/ });
    expect(select).toHaveStyleRule('color', 'var(--picker-color-text-disabled)', { target: /:disabled$/ });
    expect(select).toHaveStyleRule('border-color', 'var(--picker-color-border-interactive-negative-enabled)', { target: /:invalid$/ });
  });
});
