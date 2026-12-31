import React, { forwardRef } from 'react';
import { Box } from '../box';
import { useDefaultProps } from '../default-props';
import {
  useAlertMessageStyle,
} from './styles';
import useAlertContext from './useAlertContext';

/**
 * @typedef {Object} AlertMessageProps
 * @property {React.ReactNode} [children] - The content of the alert message.
 */

/**
 * @type {ForwardRefComponent<'div', AlertMessageProps>}
 */
const AlertMessage = forwardRef((inProps, ref) => {
  const props = useDefaultProps({ props: inProps, name: 'AlertMessage' });
  const alertContext = useAlertContext(); // context might be an undefined value
  const {
    isClosable,
  } = { ...alertContext };
  const styleProps = useAlertMessageStyle({ isClosable });

  return (
    <Box
      ref={ref}
      {...styleProps}
      {...props}
    />
  );
});

AlertMessage.displayName = 'AlertMessage';

export default AlertMessage;
