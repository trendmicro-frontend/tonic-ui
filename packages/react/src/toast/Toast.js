import { runIfFn } from '@tonic-ui/utils';
import { composeSx } from '@tonic-ui/utils/internal';
import React, { forwardRef } from 'react';
import { Box } from '../box';
import { LightMode } from '../color-mode';
import { useDefaultProps } from '../default-props';
import useShallowMemo from '../utils/useShallowMemo';
import { ToastContext } from './context';
import { defaultStatus } from './defaults';
import { useToastStyle } from './styles';

/**
 * @typedef {Object} ToastProps
 * @property {React.ReactNode | ((context: import('./context').ToastContextValue) => React.ReactNode)} [children] - The content.
 * @property {import('./context').ToastStatus} [status='none'] - The message status.
 * @property {() => void} [onClose] - Called when a ToastCloseButton is activated.
 */

/** @type {ForwardRefComponent<'div', ToastProps, HTMLDivElement>} */
const Toast = forwardRef((inProps, ref) => {
  const {
    __sx: __sxProp,
    status = defaultStatus,
    onClose,
    children,
    ...rest
  } = useDefaultProps({ props: inProps, name: 'Toast' });
  const shallowMemo = useShallowMemo();
  const context = shallowMemo({ status, onClose });
  const styleProps = useToastStyle({ status });

  return (
    <ToastContext.Provider value={context}>
      <LightMode __sx={{ minWidth: 0, maxWidth: '100%' }}>
        <Box ref={ref} {...rest} __sx={composeSx(styleProps, __sxProp)}>
          {runIfFn(children, context)}
        </Box>
      </LightMode>
    </ToastContext.Provider>
  );
});

Toast.displayName = 'Toast';

export default Toast;
