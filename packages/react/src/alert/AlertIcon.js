import {
  SuccessIcon,
  InfoIcon,
  WarningMinorIcon,
  ErrorIcon,
  FlagOIcon,
  InfoOIcon,
} from '@tonic-ui/react-icons';
import { composeSx } from '@tonic-ui/utils/internal';
import React, { forwardRef } from 'react';
import { Box } from '../box';
import { useDefaultProps } from '../default-props';
import { useAlertIconStyle } from './styles';
import useAlert from './useAlert';

const statusIcons = {
  success: SuccessIcon,
  info: InfoIcon,
  warning: WarningMinorIcon,
  error: ErrorIcon,
  promotion: FlagOIcon,
  neutral: InfoOIcon,
};

/**
 * @typedef {Object} AlertIconProps
 * @property {React.ReactNode} [children] - The custom icon.
 */

/** @type {ForwardRefComponent<'div', AlertIconProps, HTMLDivElement>} */
const AlertIcon = forwardRef((inProps, ref) => {
  const { __sx: __sxProp, children, ...rest } = useDefaultProps({ props: inProps, name: 'AlertIcon' });
  const context = useAlert();
  const StatusIcon = statusIcons[context?.status];
  const styleProps = useAlertIconStyle({ status: context?.status, variant: context?.variant });
  if (children === false || (!StatusIcon && (children === null || children === undefined))) {
    return null;
  }
  return (
    <Box ref={ref} {...rest} __sx={composeSx(styleProps, __sxProp)}>
      {children ?? <StatusIcon size="4x" />}
    </Box>
  );
});

AlertIcon.displayName = 'AlertIcon';

export default AlertIcon;
