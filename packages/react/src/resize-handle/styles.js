const useResizeHandleStyle = ({ axis, isResizing }) => {
  const isVertical = axis === 'y';
  const translucentBackgroundColor = 'overlay.thin';
  const hoverableSize = '2x';
  const translucentSize = '1x';

  return {
    backgroundColor: isResizing ? translucentBackgroundColor : 'transparent',
    boxSizing: isResizing ? 'content-box' : 'border-box',
    cursor: isVertical ? 'row-resize' : 'col-resize',
    touchAction: 'none',
    userSelect: 'none',
    [isVertical ? 'height' : 'width']: isResizing ? translucentSize : hoverableSize,
  };
};

export {
  useResizeHandleStyle,
};
