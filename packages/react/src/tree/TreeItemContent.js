import { useMergeRefs } from '@tonic-ui/react-hooks';
import { callEventHandlers } from '@tonic-ui/utils';
import React, { forwardRef, useCallback } from 'react';
import { Box } from '../box';
import { useDefaultProps } from '../default-props';
import { useTheme } from '../theme';
import { useTreeItemContentStyle } from './styles';
import useTreeContext from './useTreeContext';
import useTreeItemContext from './useTreeItemContext';

/**
 * @typedef {Object} TreeItemContentProps
 * @property {React.ReactNode} [children] - Content of the tree item.
 */

/**
 * @type {ForwardRefComponent<'div', TreeItemContentProps>}
 */
const TreeItemContent = forwardRef((inProps, ref) => {
  const {
    onClick: onClickProp,
    onMouseDown: onMouseDownProp,
    style: styleProp,
    ...rest
  } = useDefaultProps({ props: inProps, name: 'TreeItemContent' });
  const theme = useTheme();
  const {
    multiSelect,
  } = useTreeContext();
  const context = useTreeItemContext();
  const {
    contentRef, // internal use only
    isDisabled,
    isSelected,
    nodeDepth,
    select,
    selectRange,
    toggleSelection,
  } = { ...context };
  const combinedRef = useMergeRefs(contentRef, ref);

  const onClick = useCallback((event) => {
    const isCtrlPressed = event.ctrlKey;
    const isMetaPressed = event.metaKey;
    const isShiftPressed = event.shiftKey;

    if (multiSelect && isShiftPressed) {
      selectRange();
      return;
    }

    if (multiSelect && (isCtrlPressed || isMetaPressed)) {
      toggleSelection();
      return;
    }

    select();
  }, [multiSelect, select, selectRange, toggleSelection]);

  const onMouseDown = useCallback((event) => {
    const isCtrlPressed = event.ctrlKey;
    const isMetaPressed = event.metaKey;
    const isShiftPressed = event.shiftKey;

    if ((isCtrlPressed || isMetaPressed || isShiftPressed) || isDisabled) {
      // Prevent text selection
      event.preventDefault();
    }
  }, [isDisabled]);

  const style = {
    paddingLeft: `calc(${nodeDepth} * ${theme.get('size.6x')} + ${theme.get('size.3x')})`,
    ...styleProp,
  };
  const tabIndex = -1;
  const styleProps = useTreeItemContentStyle({ isDisabled, isSelected, tabIndex });

  return (
    <Box
      ref={combinedRef}
      onClick={callEventHandlers(onClickProp, onClick)}
      onMouseDown={callEventHandlers(onMouseDownProp, onMouseDown)}
      style={style}
      tabIndex={tabIndex}
      {...styleProps}
      {...rest}
    />
  );
});

TreeItemContent.displayName = 'TreeItemContent';

export default TreeItemContent;
