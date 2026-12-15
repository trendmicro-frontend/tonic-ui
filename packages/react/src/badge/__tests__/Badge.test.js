import { testA11y } from '@tonic-ui/react/test-utils/accessibility';
import { render } from '@tonic-ui/react/test-utils/render';
import { Badge, Flex } from '@tonic-ui/react/src';
import { AlertIcon } from '@tonic-ui/react-icons/src';
import { warnDeprecatedProps } from '@tonic-ui/utils';
import React from 'react';

jest.mock('@tonic-ui/utils', () => ({
  ...jest.requireActual('@tonic-ui/utils'),
  warnDeprecatedProps: jest.fn(),
}));

describe('Badge', () => {
  it('should render correctly', async () => {
    const renderOptions = {};
    const { container } = render((
      <Flex columnGap="4x">
        <Badge variant="dot" />
        <Badge variant="solid" content={5} />
        <Badge variant="dot">
          <AlertIcon size="4x" />
        </Badge>
        <Badge variant="solid" content={5}>
          <AlertIcon size="4x" />
        </Badge>
        <Badge variant="solid" content="99+">
          <AlertIcon size="4x" />
        </Badge>
      </Flex>
    ), renderOptions);

    expect(container).toMatchSnapshot();

    await testA11y(container);
  });

  it('renders zero as badge content without forwarding it as an HTML attribute', () => {
    const { getByText } = render(<Badge content={0}>Anchor</Badge>);
    expect(getByText('0')).not.toHaveAttribute('content');
  });

  it('hides a solid badge with no content and ignores content for a dot', () => {
    const { getByTestId, getByText, queryByTestId, queryByText, rerender } = render(
      <Badge data-testid="badge">Anchor</Badge>
    );
    expect(getByText('Anchor')).toBeVisible();
    expect(queryByTestId('badge')).not.toBeInTheDocument();
    const anchor = getByText('Anchor');
    rerender(<Badge content={0} data-testid="badge">Anchor</Badge>);
    expect(getByTestId('badge')).toHaveTextContent('0');
    rerender(<Badge content={null} data-testid="badge">Anchor</Badge>);
    expect(queryByTestId('badge')).not.toBeInTheDocument();
    expect(getByText('Anchor')).toBe(anchor);
    rerender(<Badge variant="dot" content="New" data-testid="dot">Anchor</Badge>);
    expect(getByTestId('dot')).toBeVisible();
    expect(queryByText('New')).not.toBeInTheDocument();
  });

  it('supports deprecated props and gives explicit content precedence', () => {
    const { getByText, queryByText, getByTestId, rerender } = render(<Badge badgeContent={5} />);
    expect(getByText('5')).toBeVisible();
    rerender(<Badge badgeContent={5} content={0} />);
    expect(getByText('0')).toBeVisible();
    rerender(<Badge badgeContent={5} content={null} />);
    expect(queryByText('5')).toBeNull();
    rerender(<Badge isInvisible content={5}>Anchor</Badge>);
    expect(queryByText('5')).toBeNull();
    expect(getByText('Anchor')).toBeVisible();
    rerender(<Badge isInvisible={false} data-testid="empty" />);
    expect(getByTestId('empty')).toBeVisible();
    expect(warnDeprecatedProps.mock.calls.map(([prop]) => prop)).toEqual(['badgeContent', 'isInvisible']);
  });

  it('applies wrapper and consumer styles to the badge only', () => {
    const { getByText } = render(
      <Badge content={5} __sx={{ color: 'red' }} sx={{ backgroundColor: 'blue' }}>Anchor</Badge>
    );
    expect(getByText('5')).toHaveStyleRule('color', 'red');
    expect(getByText('5')).toHaveStyleRule('background-color', 'blue');
    expect(getByText('Anchor')).not.toHaveStyleRule('color', 'red');
  });

  describe('variants', () => {
    const variants = ['solid', 'dot'];
    const placements = ['top-left', 'top-right', 'bottom-left', 'bottom-right'];

    variants.forEach((variant) => {
      it(`should render ${variant} variant`, () => {
        const { asFragment } = render(
          <Badge variant={variant} content={variant === 'solid' ? 5 : undefined}>
            <AlertIcon size="4x" />
          </Badge>
        );
        expect(asFragment()).toMatchSnapshot();
      });
    });

    placements.forEach((placement) => {
      it(`should render with ${placement} placement`, () => {
        const { asFragment } = render(
          <Badge variant="solid" content={5} placement={placement}>
            <AlertIcon size="4x" />
          </Badge>
        );
        expect(asFragment()).toMatchSnapshot();
      });
    });
  });
});
