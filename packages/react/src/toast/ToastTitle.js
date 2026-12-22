import { composeSx } from '@tonic-ui/utils/internal';
import React, { forwardRef } from 'react';
import { Box } from '../box';
import { useDefaultProps } from '../default-props';
import { useToastTitleStyle } from './styles';

/**
 * @typedef {Object} ToastTitleProps
 * @property {React.ReactNode} [children] - The content of the toast title.
 */

/** @type {ForwardRefComponent<'div', ToastTitleProps, HTMLDivElement>} */
const ToastTitle = forwardRef((inProps, ref) => {
  const { __sx: __sxProp, ...rest } = useDefaultProps({ props: inProps, name: 'ToastTitle' });
  const styleProps = useToastTitleStyle();
  return <Box ref={ref} {...rest} __sx={composeSx(styleProps, __sxProp)} />;
});

ToastTitle.displayName = 'ToastTitle';

export default ToastTitle;
