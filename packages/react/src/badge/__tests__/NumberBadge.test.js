import { render } from '@tonic-ui/react/test-utils/render';
import { NumberBadge } from '@tonic-ui/react/src';
import React, { createRef } from 'react';

describe('NumberBadge', () => {
  it('shows formatted counts on their own and renders nothing without a label', () => {
    const { container, rerender } = render(<NumberBadge label="999+" />);
    expect(container.firstChild).toHaveTextContent('999+');
    rerender(<NumberBadge />);
    expect(container).toBeEmptyDOMElement();
  });

  it('shows zero and keeps the same anchor when the count disappears', () => {
    const ref = createRef();
    const { getByText, rerender } = render(
      <NumberBadge label={0} ref={ref} sx={{ color: 'red' }}><button type="button">Alerts</button></NumberBadge>
    );
    const anchor = getByText('Alerts');
    expect(ref.current).toBe(getByText('0'));
    expect(ref.current).toHaveStyleRule('color', 'red');
    expect(ref.current).toHaveStyleRule('transform', 'translate(50%, -50%)');
    rerender(<NumberBadge ref={ref}><button type="button">Alerts</button></NumberBadge>);
    expect(getByText('Alerts')).toBe(anchor);
    expect(ref.current).toBeNull();
  });
});
