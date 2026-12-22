import { composeSx } from '@tonic-ui/utils/internal';
import React, { forwardRef } from 'react';
import { Box } from '../box';
import { useDefaultProps } from '../default-props';
import { useAlertTitleStyle } from './styles';

/**
 * @typedef {Object} AlertTitleProps
 * @property {React.ReactNode} [children] - The content of the alert title.
 */

/** @type {ForwardRefComponent<'div', AlertTitleProps, HTMLDivElement>} */
const AlertTitle = forwardRef((inProps, ref) => {
  const { __sx: __sxProp, ...rest } = useDefaultProps({ props: inProps, name: 'AlertTitle' });
  const styleProps = useAlertTitleStyle();
  return <Box ref={ref} {...rest} __sx={composeSx(styleProps, __sxProp)} />;
});

AlertTitle.displayName = 'AlertTitle';

export default AlertTitle;
