import React, { forwardRef } from 'react';
import { Box } from '../box';
import { useDefaultProps } from '../default-props';
import {
  useModalHeaderStyle,
} from './styles';
import useModalContext from './useModalContext';

/**
 * @typedef {Object} ModalHeaderProps
 * @property {React.ReactNode} [children] - The content of the modal header.
 */

/**
 * @type {ForwardRefComponent<'div', ModalHeaderProps>}
 */
const ModalHeader = forwardRef((inProps, ref) => {
  const props = useDefaultProps({ props: inProps, name: 'ModalHeader' });
  const modalContext = useModalContext(); // context might be an undefined value
  const {
    isClosable,
  } = { ...modalContext };
  const styleProps = useModalHeaderStyle({ isClosable });

  return (
    <Box
      ref={ref}
      {...styleProps}
      {...props}
    />
  );
});

ModalHeader.displayName = 'ModalHeader';

export default ModalHeader;
