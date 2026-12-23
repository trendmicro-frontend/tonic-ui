import { composeSx } from '@tonic-ui/utils/internal';
import React, { forwardRef } from 'react';
import { Box } from '../box';
import { useDefaultProps } from '../default-props';
import { useToastDescriptionStyle } from './styles';

/**
 * @typedef {Object} ToastDescriptionProps
 * @property {React.ReactNode} [children] - The content of the toast description.
 */

/** @type {ForwardRefComponent<'div', ToastDescriptionProps, HTMLDivElement>} */
const ToastDescription = forwardRef((inProps, ref) => {
  const { __sx: __sxProp, ...rest } = useDefaultProps({ props: inProps, name: 'ToastDescription' });
  const styleProps = useToastDescriptionStyle();
  return <Box ref={ref} {...rest} __sx={composeSx(styleProps, __sxProp)} />;
});

ToastDescription.displayName = 'ToastDescription';

export default ToastDescription;
