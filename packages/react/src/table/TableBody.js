import React, { forwardRef } from 'react';
import { Box } from '../box';
import { useDefaultProps } from '../default-props';
import useShallowMemo from '../utils/useShallowMemo';
import { GROUP_VARIANT_BODY, LAYOUT_TABLE } from './constants';
import { TableGroupContext } from './context';
import { useTableBodyStyle } from './styles';
import useTableContext from './useTableContext';

/**
 * @typedef {Object} TableBodyProps
 * @property {React.ReactNode} [children] - The content of the table body.
 */

/**
 * @type {ForwardRefComponent<'div', TableBodyProps>}
 */
const TableBody = forwardRef((inProps, ref) => {
  const {
    role: roleProp,
    ...rest
  } = useDefaultProps({ props: inProps, name: 'TableBody' });
  const { layout } = useTableContext();
  const as = layout === LAYOUT_TABLE ? 'tbody' : undefined;
  const role = roleProp ?? 'rowgroup';
  const groupVariant = GROUP_VARIANT_BODY;
  const shallowMemo = useShallowMemo();
  const context = shallowMemo({
    groupVariant,
  });
  const styleProps = useTableBodyStyle({ layout });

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

TableBody.displayName = 'TableBody';

export default TableBody;
