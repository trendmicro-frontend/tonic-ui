import { composeSx } from '@tonic-ui/utils/internal';
import React, { forwardRef } from 'react';
import { Box } from '../box';
import { useDefaultProps } from '../default-props';
import { useAlertContentStyle } from './styles';

/**
 * @typedef {Object} AlertContentProps
 * @property {React.ReactNode} [children] - The content of the alert content.
 */

/** @type {ForwardRefComponent<'div', AlertContentProps, HTMLDivElement>} */
const AlertContent = forwardRef((inProps, ref) => {
  const { __sx: __sxProp, ...rest } = useDefaultProps({ props: inProps, name: 'AlertContent' });
  const styleProps = useAlertContentStyle();
  return <Box ref={ref} {...rest} __sx={composeSx(styleProps, __sxProp)} />;
});

AlertContent.displayName = 'AlertContent';

export default AlertContent;
