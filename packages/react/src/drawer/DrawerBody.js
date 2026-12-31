import React, { forwardRef } from 'react';
import { Box } from '../box';
import { useDefaultProps } from '../default-props';
import {
  useDrawerBodyStyle,
} from './styles';
import useDrawerContext from './useDrawerContext';

/**
 * @typedef {Object} DrawerBodyProps
 * @property {React.ReactNode} [children] - The content of the drawer body.
 */

/**
 * @type {ForwardRefComponent<'div', DrawerBodyProps>}
 */
const DrawerBody = forwardRef((inProps, ref) => {
  const props = useDefaultProps({ props: inProps, name: 'DrawerBody' });
  const drawerContext = useDrawerContext(); // context might be an undefined value
  const {
    scrollBehavior, // internal use only
  } = { ...drawerContext };
  const styleProps = useDrawerBodyStyle({ scrollBehavior });

  return (
    <Box
      ref={ref}
      {...styleProps}
      {...props}
    />
  );
});

DrawerBody.displayName = 'DrawerBody';

export default DrawerBody;
