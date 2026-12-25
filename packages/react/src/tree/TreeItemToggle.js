import { ariaAttr, callEventHandlers } from '@tonic-ui/utils';
import { ensureFunction } from 'ensure-type';
import React, { forwardRef, useCallback } from 'react';
import { ButtonBase } from '../button';
import { useDefaultProps } from '../default-props';
import useButtonEventHandlers from '../utils/useButtonEventHandlers';
import {
  useTreeItemToggleStyle,
} from './styles';
import useTreeItemContext from './useTreeItemContext';

/**
 * @typedef {Object} TreeItemToggleProps
 * @property {React.ReactNode | ((context: { getTreeItemToggleProps: () => React.HTMLAttributes<HTMLButtonElement> & { ref: React.RefCallback<HTMLElement> } }) => React.ReactNode)} [children] - A function child can be used instead of a React element. This function is called with `getTreeItemToggleProps`.
 * @property {boolean} [disabled] - Whether the toggle is disabled.
 */

/**
 * @type {ForwardRefComponent<'button', TreeItemToggleProps>}
 */
const TreeItemToggle = forwardRef((inProps, ref) => {
  const {
    children,
    disabled,
    onClick: onClickProp,
    onKeyDown: onKeyDownProp,
    ...rest
  } = useDefaultProps({ props: inProps, name: 'TreeItemToggle' });
  const {
    isExpanded,
    toggleExpansion,
  } = useTreeItemContext();
  const preventNodeSelection = useCallback((event) => {
    // Stop event bubbling to prevent the node from being selected
    event.stopPropagation();
  }, []);
  const styleProps = useTreeItemToggleStyle();

  const { onClick, onKeyDown } = useButtonEventHandlers({
    disabled,
    onActivate: () => ensureFunction(toggleExpansion)(),
  });

  const getTreeItemToggleProps = () => ({
    'aria-disabled': ariaAttr(disabled),
    'aria-expanded': ariaAttr(isExpanded),
    disabled,
    onClick: callEventHandlers(onClickProp, preventNodeSelection, onClick),
    onKeyDown: callEventHandlers(onKeyDownProp, preventNodeSelection, onKeyDown),
    ref,
    role: 'button',
    tabIndex: -1,
    ...styleProps,
    ...rest,
  });

  if (typeof children === 'function') {
    return children({
      getTreeItemToggleProps,
    });
  }

  return (
    <ButtonBase {...getTreeItemToggleProps()}>
      {children}
    </ButtonBase>
  );
});

TreeItemToggle.displayName = 'TreeItemToggle';

export default TreeItemToggle;
