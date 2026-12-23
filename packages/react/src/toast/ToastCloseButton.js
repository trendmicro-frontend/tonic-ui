import { CloseSIcon } from '@tonic-ui/react-icons';
import { callEventHandlers } from '@tonic-ui/utils';
import { composeSx } from '@tonic-ui/utils/internal';
import React, { forwardRef } from 'react';
import { ButtonBase } from '../button';
import { useDefaultProps } from '../default-props';
import { useToastCloseButtonStyle } from './styles';
import useToast from './useToast';

/**
 * @typedef {Object} ToastCloseButtonProps
 * @property {React.ReactNode} [children] - The content of the close button.
 */

/** @type {ForwardRefComponent<'button', ToastCloseButtonProps, HTMLButtonElement>} */
const ToastCloseButton = forwardRef((inProps, ref) => {
  const { __sx: __sxProp, children, onClick, ...rest } = useDefaultProps({ props: inProps, name: 'ToastCloseButton' });
  const context = useToast();
  const styleProps = useToastCloseButtonStyle();
  return (
    <ButtonBase aria-label="Close" type="button" ref={ref} {...rest} onClick={callEventHandlers(onClick, context?.onClose)} __sx={composeSx(styleProps, __sxProp)}>
      {children ?? <CloseSIcon size="4x" />}
    </ButtonBase>
  );
});

ToastCloseButton.displayName = 'ToastCloseButton';

export default ToastCloseButton;
