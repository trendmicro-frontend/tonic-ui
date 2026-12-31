import { CloseSIcon } from '@tonic-ui/react-icons';
import { callEventHandlers } from '@tonic-ui/utils';
import React, { forwardRef } from 'react';
import { ButtonBase } from '../button';
import { useDefaultProps } from '../default-props';
import { useTagCloseButtonStyle } from './styles';
import useTagContext from './useTagContext';

/**
 * @typedef {Object} TagCloseButtonProps
 * @property {React.ReactNode} [children] - The content of the tag close button.
 */

/**
 * @type {ForwardRefComponent<'button', TagCloseButtonProps>}
 */
const TagCloseButton = forwardRef((inProps, ref) => {
  const {
    children,
    onClick: onClickProp,
    ...rest
  } = useDefaultProps({ props: inProps, name: 'TagCloseButton' });
  const tagContext = useTagContext(); // context might be an undefined value
  const {
    disabled,
    // The `isClosable` prop determines whether the close button should be displayed and allows for control over its positioning
    isClosable,
    onClose,
  } = { ...tagContext };
  const styleProps = useTagCloseButtonStyle({ isClosable });

  return (
    <ButtonBase
      aria-label="Close"
      ref={ref}
      disabled={disabled}
      onClick={callEventHandlers(onClickProp, onClose)}
      {...styleProps}
      {...rest}
    >
      {children ?? <CloseSIcon size="4x" />}
    </ButtonBase>
  );
});

export default TagCloseButton;
