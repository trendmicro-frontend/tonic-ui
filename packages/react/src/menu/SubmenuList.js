import React, { forwardRef } from 'react';
import { useDefaultProps } from '../default-props';
import SubmenuContent from './SubmenuContent';
import { useSubmenuListStyle } from './styles';
import useSubmenuContext from './useSubmenuContext';

/**
 * @typedef {Object} SubmenuListProps
 * @property {React.ReactNode} [children] - The submenu items to be displayed.
 */

/**
 * @type {ForwardRefComponent<'div', SubmenuListProps>}
 */
const SubmenuList = forwardRef((inProps, ref) => {
  const props = useDefaultProps({ props: inProps, name: 'SubmenuList' });
  const submenuContext = useSubmenuContext(); // context might be an undefined value
  const {
    isOpen,
    placement,
  } = { ...submenuContext };
  const styleProps = useSubmenuListStyle({ isOpen, placement });

  return (
    <SubmenuContent
      ref={ref}
      {...styleProps}
      {...props}
    />
  );
});

SubmenuList.displayName = 'SubmenuList';

export default SubmenuList;
