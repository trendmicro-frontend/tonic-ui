import { render } from '@tonic-ui/react/test-utils/render';
import { DotBadge } from '@tonic-ui/react/src';
import React, { createRef } from 'react';

describe('DotBadge', () => {
  it('renders a standalone dot without positioning', () => {
    const ref = createRef();
    const { container } = render(<DotBadge ref={ref} />);
    expect(ref.current).toBe(container.firstChild);
    expect(ref.current).toHaveStyleRule('border-radius', '50%');
    expect(ref.current).not.toHaveStyleRule('position', 'absolute');
  });

  it('positions the dot and hides it independently of the anchor', () => {
    const ref = createRef();
    const { getByText } = render(
      <DotBadge ref={ref} placement="bottom-left" sx={{ display: 'none' }}>Inbox</DotBadge>
    );
    expect(ref.current).toHaveStyleRule('transform', 'translate(-50%, 50%)');
    expect(ref.current).not.toBeVisible();
    expect(getByText('Inbox')).toBeVisible();
  });
});
