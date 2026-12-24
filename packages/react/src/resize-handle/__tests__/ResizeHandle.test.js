import { fireEvent } from '@testing-library/react';
import { render } from '@tonic-ui/react/test-utils/render';
import { ResizeHandle } from '@tonic-ui/react/src';
import React from 'react';

describe('ResizeHandle', () => {
  it('should render correctly', () => {
    const renderOptions = {};
    const { container } = render((
      <ResizeHandle />
    ), renderOptions);

    expect(container).toMatchSnapshot();
  });

  it('switches from width to height and reports both drag coordinates', () => {
    const onResize = jest.fn();
    const { container, rerender } = render(<ResizeHandle axis="x" />);
    const handle = container.firstChild;
    expect(handle).toHaveStyleRule('cursor', 'col-resize');
    expect(handle).toHaveStyleRule('width', 'var(--tonic-size-2x)');

    rerender(<ResizeHandle axis="y" onResize={onResize} />);
    expect(handle).not.toHaveAttribute('axis');
    expect(handle).toHaveStyleRule('cursor', 'row-resize');
    expect(handle).toHaveStyleRule('height', 'var(--tonic-size-2x)');
    fireEvent.mouseDown(handle, { clientX: 10, clientY: 50 });
    expect(handle).toHaveStyleRule('height', 'var(--tonic-size-1x)');
    fireEvent.mouseMove(document, { clientX: 10, clientY: 80 });
    expect(onResize).toHaveBeenCalledWith({ clientX: 10, clientY: 80 });
    fireEvent.mouseUp(document);
    expect(handle).toHaveStyleRule('height', 'var(--tonic-size-2x)');
  });

  it('should ignore multi-touch events', () => {
    const onResizeStart = jest.fn();

    const { container } = render(
      <ResizeHandle
        onResizeStart={onResizeStart}
      />
    );

    const resizeHandle = container.firstChild;

    // Simulate touchstart with multiple touches
    const touchStartEvent = new TouchEvent('touchstart', {
      bubbles: true,
      touches: [
        { clientX: 100, clientY: 100 },
        { clientX: 200, clientY: 200 },
      ],
    });
    resizeHandle.dispatchEvent(touchStartEvent);

    expect(onResizeStart).not.toHaveBeenCalled();
  });

  it('should apply cursor style', () => {
    const { container } = render(
      <ResizeHandle />
    );

    const resizeHandle = container.firstChild;

    // Should have col-resize cursor
    expect(resizeHandle).toHaveStyle({
      cursor: 'col-resize',
    });
  });
});
