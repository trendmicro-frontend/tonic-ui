import { composeSx } from '@tonic-ui/utils/internal';
import React, { forwardRef } from 'react';
import { Box } from '../box';
import { useDefaultProps } from '../default-props';
import { useAlertDescriptionStyle } from './styles';

/**
 * @typedef {Object} AlertDescriptionProps
 * @property {React.ReactNode} [children] - The content of the alert description.
 */

/** @type {ForwardRefComponent<'div', AlertDescriptionProps, HTMLDivElement>} */
const AlertDescription = forwardRef((inProps, ref) => {
  const { __sx: __sxProp, ...rest } = useDefaultProps({ props: inProps, name: 'AlertDescription' });
  const styleProps = useAlertDescriptionStyle();
  return <Box ref={ref} {...rest} __sx={composeSx(styleProps, __sxProp)} />;
});

AlertDescription.displayName = 'AlertDescription';

export default AlertDescription;
