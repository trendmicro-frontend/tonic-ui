import {
  SuccessIcon,
  InfoIcon,
  WarningMinorIcon,
  ErrorIcon,
} from '@tonic-ui/react-icons';
import { composeSx } from '@tonic-ui/utils/internal';
import React, { forwardRef } from 'react';
import { Box } from '../box';
import { useDefaultProps } from '../default-props';
import { useToastIconStyle } from './styles';
import useToast from './useToast';

const statusIcons = {
  success: SuccessIcon,
  info: InfoIcon,
  warning: WarningMinorIcon,
  error: ErrorIcon,
};

/**
 * @typedef {Object} ToastIconProps
 * @property {React.ReactNode} [children] - The custom icon.
 */

/** @type {ForwardRefComponent<'div', ToastIconProps, HTMLDivElement>} */
const ToastIcon = forwardRef((inProps, ref) => {
  const { __sx: __sxProp, children, ...rest } = useDefaultProps({ props: inProps, name: 'ToastIcon' });
  const context = useToast();
  const StatusIcon = statusIcons[context?.status];
  const styleProps = useToastIconStyle({ status: context?.status });
  if (children === false || (!StatusIcon && (children === null || children === undefined))) {
    return null;
  }
  return (
    <Box ref={ref} {...rest} __sx={composeSx(styleProps, __sxProp)}>
      {children ?? <StatusIcon size="4x" />}
    </Box>
  );
});

ToastIcon.displayName = 'ToastIcon';

export default ToastIcon;
