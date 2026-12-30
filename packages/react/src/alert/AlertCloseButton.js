import { CloseSIcon } from '@tonic-ui/react-icons';
import { callEventHandlers } from '@tonic-ui/utils';
import { composeSx } from '@tonic-ui/utils/internal';
import React, { forwardRef } from 'react';
import { ButtonBase } from '../button';
import { useDefaultProps } from '../default-props';
import { useAlertCloseButtonStyle } from './styles';
import useAlert from './useAlert';

/**
 * @typedef {Object} AlertCloseButtonProps
 * @property {React.ReactNode} [children] - The content of the close button.
 */

/** @type {ForwardRefComponent<'button', AlertCloseButtonProps, HTMLButtonElement>} */
const AlertCloseButton = forwardRef((inProps, ref) => {
  const { __sx: __sxProp, children, onClick, ...rest } = useDefaultProps({ props: inProps, name: 'AlertCloseButton' });
  const context = useAlert();
  const styleProps = useAlertCloseButtonStyle();
  return (
    <ButtonBase aria-label="Close" type="button" ref={ref} {...rest} onClick={callEventHandlers(onClick, context?.onClose)} __sx={composeSx(styleProps, __sxProp)}>
      {children ?? <CloseSIcon size="4x" />}
    </ButtonBase>
  );
});

AlertCloseButton.displayName = 'AlertCloseButton';

export default AlertCloseButton;
