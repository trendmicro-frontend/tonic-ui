import React, { forwardRef } from 'react';
import { Box } from '../box';
import { useDefaultProps } from '../default-props';
import useShallowMemo from '../utils/useShallowMemo';
import { GROUP_VARIANT_FOOTER, LAYOUT_TABLE } from './constants';
import { TableGroupContext } from './context';
import { useTableFooterStyle } from './styles';
import useTableContext from './useTableContext';

/**
 * @typedef {Object} TableFooterProps
 * @property {React.ReactNode} [children] - The content of the table footer.
 */

/**
 * @type {ForwardRefComponent<'div', TableFooterProps>}
 */
const TableFooter = forwardRef((inProps, ref) => {
  const {
    role: roleProp,
    ...rest
  } = useDefaultProps({ props: inProps, name: 'TableFooter' });
  const { layout } = useTableContext();
  const as = layout === LAYOUT_TABLE ? 'tfoot' : undefined;
  const role = roleProp ?? 'rowgroup';
  const groupVariant = GROUP_VARIANT_FOOTER;
  const shallowMemo = useShallowMemo();
  const context = shallowMemo({
    groupVariant,
  });
  const styleProps = useTableFooterStyle({ layout });

  return (
    <TableGroupContext.Provider value={context}>
      <Box
        as={as}
        ref={ref}
        role={role}
        {...styleProps}
        {...rest}
      />
    </TableGroupContext.Provider>
  );
});

TableFooter.displayName = 'TableFooter';

export default TableFooter;
