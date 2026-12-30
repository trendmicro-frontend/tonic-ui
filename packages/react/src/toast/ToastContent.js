import { composeSx } from '@tonic-ui/utils/internal';
import React, { forwardRef } from 'react';
import { Box } from '../box';
import { useDefaultProps } from '../default-props';
import { useToastContentStyle } from './styles';

/**
 * @typedef {Object} ToastContentProps
 * @property {React.ReactNode} [children] - The content of the toast content.
 */

/** @type {ForwardRefComponent<'div', ToastContentProps, HTMLDivElement>} */
const ToastContent = forwardRef((inProps, ref) => {
  const { __sx: __sxProp, ...rest } = useDefaultProps({ props: inProps, name: 'ToastContent' });
  const styleProps = useToastContentStyle();
  return <Box ref={ref} {...rest} __sx={composeSx(styleProps, __sxProp)} />;
});

ToastContent.displayName = 'ToastContent';

export default ToastContent;
