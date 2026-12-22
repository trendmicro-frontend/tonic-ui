import { CloseIcon } from '@tonic-ui/react-icons';
import { callEventHandlers } from '@tonic-ui/utils';
import React, { forwardRef } from 'react';
import { ButtonBase } from '../button';
import { useDefaultProps } from '../default-props';
import {
  useModalCloseButtonStyle,
} from './styles';
import useModalContext from './useModalContext';

/**
 * @typedef {Object} ModalCloseButtonProps
 * @property {React.ReactNode} [children] - The content of the close button.
 */

/**
 * @type {ForwardRefComponent<'button', ModalCloseButtonProps>}
 */
const ModalCloseButton = forwardRef((inProps, ref) => {
  const {
    children,
    onClick: onClickProp,
    ...rest
  } = useDefaultProps({ props: inProps, name: 'ModalCloseButton' });
  const modalContext = useModalContext(); // context might be an undefined value
  const {
    onClose,
  } = { ...modalContext };
  const styleProps = useModalCloseButtonStyle();

  return (
    <ButtonBase
      aria-label="Close"
      ref={ref}
      onClick={callEventHandlers(onClickProp, onClose)}
      {...styleProps}
      {...rest}
    >
      {children ?? <CloseIcon size="4x" />}
    </ButtonBase>
  );
});

ModalCloseButton.displayName = 'ModalCloseButton';

export default ModalCloseButton;
