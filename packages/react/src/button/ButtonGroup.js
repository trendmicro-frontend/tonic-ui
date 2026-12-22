import { runIfFn } from '@tonic-ui/utils';
import React, { Children, Fragment, forwardRef, isValidElement } from 'react';
import { Box } from '../box';
import { useDefaultProps } from '../default-props';
import { Divider } from '../divider';
import { equalWidthColumns } from '../shared/styles';
import useShallowMemo from '../utils/useShallowMemo';
import { ButtonGroupContext } from './context';
import { useButtonGroupStyle } from './styles';

const defaultOrientation = 'horizontal';
const defaultSize = 'md';
const defaultVariant = 'default';

// Tonic UI groups can include explicit Dividers. Keep separators at their
// intrinsic width instead of letting them occupy a button column.
const getEqualWidthTracks = (children) => Children.toArray(children).flatMap(child => {
  if (isValidElement(child) && child.type === Fragment) {
    return getEqualWidthTracks(child.props.children);
  }
  return isValidElement(child) && child.type === Divider ? ['auto'] : [equalWidthColumns.gridAutoColumns];
});

/**
 * @typedef {Object} ButtonGroupProps
 * @property {React.ReactNode | ((context: { disabled?: boolean; orientation: 'horizontal' | 'vertical'; size: 'sm' | 'md' | 'lg'; variant: import('./Button').ButtonVariant }) => React.ReactNode)} [children] - A function child can be used intead of a React element. This function is called with the context object.
 * @property {boolean} [disabled] - All buttons will be disabled.
 * @property {boolean} [equalWidth=false] - Give horizontal buttons equal widths.
 * @property {'horizontal' | 'vertical'} [orientation='horizontal'] - The orientation of the button group.
 * @property {'sm' | 'md' | 'lg'} [size='md'] - The size of the button group.
 * @property {import('./Button').ButtonVariant} [variant='default'] - The variant of the button group.
 */

/**
 * @type {ForwardRefComponent<'div', ButtonGroupProps>}
 */
const ButtonGroup = forwardRef((inProps, ref) => {
  const {
    children,
    disabled,
    equalWidth = false,
    orientation = defaultOrientation,
    size = defaultSize,
    variant = defaultVariant,
    ...rest
  } = useDefaultProps({ props: inProps, name: 'ButtonGroup' });
  const shallowMemo = useShallowMemo();
  const context = shallowMemo({
    disabled,
    orientation,
    size,
    variant,
  });
  const renderedChildren = runIfFn(children, context);
  const equalColumns = equalWidth && orientation === 'horizontal';
  const tracks = equalColumns ? getEqualWidthTracks(renderedChildren) : [];
  const styleProps = useButtonGroupStyle({ equalWidth: equalColumns, orientation, tracks });

  return (
    <ButtonGroupContext.Provider value={context}>
      <Box
        ref={ref}
        {...styleProps}
        {...rest}
      >
        {renderedChildren}
      </Box>
    </ButtonGroupContext.Provider>
  );
});

ButtonGroup.displayName = 'ButtonGroup';

export default ButtonGroup;
