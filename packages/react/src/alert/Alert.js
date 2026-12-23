import { runIfFn } from '@tonic-ui/utils';
import { composeSx } from '@tonic-ui/utils/internal';
import React, { forwardRef } from 'react';
import { Box } from '../box';
import { useDefaultProps } from '../default-props';
import useShallowMemo from '../utils/useShallowMemo';
import { AlertContext } from './context';
import { defaultStatus, defaultVariant } from './defaults';
import { useAlertStyle } from './styles';

/**
 * @typedef {Object} AlertProps
 * @property {React.ReactNode | ((context: import('./context').AlertContextValue) => React.ReactNode)} [children] - The content.
 * @property {import('./context').AlertVariant} [variant='banner'] - The visual treatment.
 * @property {import('./context').AlertStatus} [status='info'] - The message status.
 * @property {() => void} [onClose] - Called when a AlertCloseButton is activated.
 */

/** @type {ForwardRefComponent<'div', AlertProps, HTMLDivElement>} */
const Alert = forwardRef((inProps, ref) => {
  const {
    __sx: __sxProp,
    variant = defaultVariant,
    status = defaultStatus,
    onClose,
    children,
    ...rest
  } = useDefaultProps({ props: inProps, name: 'Alert' });
  const shallowMemo = useShallowMemo();
  const context = shallowMemo({ variant, status, onClose });
  const styleProps = useAlertStyle({ variant, status });

  return (
    <AlertContext.Provider value={context}>
      <Box ref={ref} {...rest} __sx={composeSx(styleProps, __sxProp)}>
        {runIfFn(children, context)}
      </Box>
    </AlertContext.Provider>
  );
});

Alert.displayName = 'Alert';

export default Alert;
