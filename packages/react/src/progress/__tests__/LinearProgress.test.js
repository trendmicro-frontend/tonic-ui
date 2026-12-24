import { render } from '@tonic-ui/react/test-utils/render';
import { testA11y } from '@tonic-ui/react/test-utils/accessibility';
import { LinearProgress } from '@tonic-ui/react/src';
import React from 'react';

describe('LinearProgress', () => {
  it('renders correctly', async () => {
    const renderOptions = {};
    const { container } = render((
      <>
        <LinearProgress aria-label="loading" value={20} />
        <LinearProgress aria-label="loading" value={40} />
        <LinearProgress aria-label="loading" value={60} />
        <LinearProgress aria-label="loading" value={80} />
      </>
    ), renderOptions);

    expect(container).toMatchSnapshot();

    await testA11y(container);
  });

  it('should have the proper aria and role attributes', () => {
    const { getByRole, rerender } = render(
      <LinearProgress
        aria-label="loading"
        variant="determinate"
        value={20}
      />
    );

    let progress = getByRole('progressbar');
    expect(progress).toHaveAttribute('aria-valuemin', '0');
    expect(progress).toHaveAttribute('aria-valuemax', '100');
    expect(progress).toHaveAttribute('aria-valuenow', '20');
    expect(progress).toHaveAttribute('aria-label', 'loading');

    // rerender as indeterminate
    rerender(<LinearProgress aria-label="in progress" variant="indeterminate" />);

    progress = getByRole('progressbar');
    expect(progress).not.toHaveAttribute('aria-valuemin', '0');
    expect(progress).not.toHaveAttribute('aria-valuemax', '100');
    expect(progress).not.toHaveAttribute('aria-valuenow');
    expect(progress).toHaveAttribute('aria-label', 'in progress');
  });

  it.each([
    [-10, 0, 100, '0'],
    [150, 0, 100, '100'],
    [5, 10, 90, '10'],
    [95, 10, 90, '90'],
  ])('announces %i within the range %i–%i as %s', (value, min, max, expected) => {
    const { getByRole } = render(
      <LinearProgress aria-label="Loading" variant="determinate" value={value} min={min} max={max} />
    );

    expect(getByRole('progressbar', { name: 'Loading' })).toHaveAttribute('aria-valuenow', expected);
  });

  it('should render with custom colors', () => {
    // Custom color
    const { getByRole, rerender } = render(
      <LinearProgress
        aria-label="custom color"
        color="red.600"
        value={50}
        variant="determinate"
      />
    );

    let progress = getByRole('progressbar');
    expect(progress).toHaveStyleRule('background-color', 'var(--tonic-color-overlay-thin)');
    expect(progress.firstChild).toHaveStyleRule('background', '#dd1128');

    // Gradient colors
    rerender(
      <LinearProgress
        aria-label="gradient"
        color={['blue.600', 'teal.400']}
        value={50}
        variant="determinate"
      />
    );

    progress = getByRole('progressbar');
    expect(progress).toHaveStyleRule('background-color', 'var(--tonic-color-overlay-thin)');
    expect(progress.firstChild).toHaveStyleRule('background', 'linear-gradient(90deg,#1362fc,#33bcae)');
  });

  it('should handle unknown variant gracefully', () => {
    const { getByRole } = render(
      <LinearProgress
        aria-label="unknown variant"
        variant="unknown"
      />
    );

    const progress = getByRole('progressbar');
    expect(progress).toBeInTheDocument();
    expect(progress).toHaveAttribute('aria-label', 'unknown variant');
  });

  it.each(['md', 12])('uses the default height for the removed size value %s', (size) => {
    const { getByRole, rerender } = render(<LinearProgress size={size} />);
    const progress = getByRole('progressbar');
    expect(progress).toHaveStyleRule('height', 'var(--tonic-size-1x)');

    rerender(<LinearProgress height="2x" />);
    expect(progress).toHaveStyleRule('height', 'var(--tonic-size-2x)');

    rerender(<LinearProgress sx={{ height: '2x' }} />);
    expect(progress).toHaveStyleRule('height', 'var(--tonic-size-2x)');
  });
});
