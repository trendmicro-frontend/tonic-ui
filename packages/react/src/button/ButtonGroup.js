import { runIfFn } from '@tonic-ui/utils';
import { composeSx } from '@tonic-ui/utils/internal';
import React, { forwardRef } from 'react';
import { Box } from '../box';
import { useDefaultProps } from '../default-props';
import useShallowMemo from '../utils/useShallowMemo';
import { ButtonGroupContext } from './context';
import { useButtonGroupStyle } from './styles';

const defaultOrientation = 'horizontal';
const defaultSize = 'md';
const defaultVariant = 'default';

/**
 * @typedef {Object} ButtonGroupProps
 * @property {React.ReactNode | ((context: { disabled?: boolean; orientation: 'horizontal' | 'vertical'; size: 'sm' | 'md' | 'lg'; variant: import('./Button').ButtonVariant }) => React.ReactNode)} [children] - A function child can be used intead of a React element. This function is called with the context object.
 * @property {boolean} [disabled] - All buttons will be disabled.
 * @property {boolean} [equalWidth=false] - Give horizontal buttons equal widths.
 * @property {'joined' | 'compact' | 'separate'} [layout='joined'] - Set the spacing and corners between buttons.
 * @property {'horizontal' | 'vertical'} [orientation='horizontal'] - The orientation of the button group.
 * @property {'sm' | 'md' | 'lg'} [size='md'] - The size of the button group.
 * @property {import('./Button').ButtonVariant} [variant='default'] - The variant of the button group.
 */

/**
 * @type {ForwardRefComponent<'div', ButtonGroupProps>}
 */
const ButtonGroup = forwardRef((inProps, ref) => {
  const {
    __sx: __sxProp,
    children,
    disabled,
    equalWidth = false,
    layout = 'joined',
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
  const styleProps = useButtonGroupStyle({ equalWidth, layout, orientation });

  return (
    <ButtonGroupContext.Provider value={context}>
      <Box
        ref={ref}
        {...rest}
        __sx={composeSx(styleProps, __sxProp)}
      >
        {runIfFn(children, context)}
      </Box>
    </ButtonGroupContext.Provider>
  );
});

ButtonGroup.displayName = 'ButtonGroup';

export default ButtonGroup;
