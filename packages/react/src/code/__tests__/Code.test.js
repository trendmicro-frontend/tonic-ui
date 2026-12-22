import { screen } from '@testing-library/react';
import { render } from '@tonic-ui/react/test-utils/render';
import { testA11y } from '@tonic-ui/react/test-utils/accessibility';
import { Code } from '@tonic-ui/react/src';
import React from 'react';

describe('Code', () => {
  it('leaves the font weight to the surrounding text unless explicitly set', () => {
    render(
      <strong>
        <Code>Inherited</Code>
        <Code sx={{ fontWeight: 500 }}>Custom</Code>
      </strong>
    );
    expect(screen.getByText('Inherited')).not.toHaveStyleRule('font-weight', expect.anything());
    expect(screen.getByText('Custom')).toHaveStyleRule('font-weight', '500');
  });
  it('should render correctly', async () => {
    const renderOptions = {};
    const { container } = render((
      <Code data-testid="Code">
        Code
      </Code>
    ), renderOptions);

    expect(screen.getByTestId('Code').tagName).toBe('CODE');

    expect(container).toMatchSnapshot();

    await testA11y(container);
  });
});
