import { ariaAttr, dataAttr } from '@tonic-ui/utils';
import { composeSx } from '@tonic-ui/utils/internal';
import React, { forwardRef } from 'react';
import { useDefaultProps } from '../default-props';
import ButtonBase from './ButtonBase';
import { useButtonStyle } from './styles';
import useButtonGroupContext from './useButtonGroupContext';

const defaultSize = 'md';
const defaultVariant = 'default';
const defaultOrientation = 'horizontal';

/**
 * @typedef {'emphasis' | 'solid' | 'neutral' | 'outline' | 'ghost' | 'primary' | 'default' | 'secondary'} ButtonVariant
 */

/**
 * @typedef {Object} ButtonProps
 * @property {React.ReactNode} [children]
 * @property {boolean} [disabled] - Disables the button and prevents user interactions.
 * @property {boolean} [selected] - Marks the button as selected and prevents interactions.
 * @property {'sm' | 'md' | 'lg'} [size='md'] - The size of the button.
 * @property {ButtonVariant} [variant='default'] - The visual style of the button.
  */

/**
 * @type {ForwardRefComponent<'button', ButtonProps>}
 */
const Button = forwardRef((inProps, ref) => {
  const {
    __sx: __sxProp,
    disabled: disabledProp,
    selected,
    size: sizeProp,
    variant: variantProp,
    ...rest
  } = useDefaultProps({ props: inProps, name: 'Button' });

  let disabled = disabledProp;
  let orientation; // No default value assigned; orientation is determined by `ButtonGroup`
  let size = sizeProp;
  let variant = variantProp;

  const buttonGroupContext = useButtonGroupContext();
  if (buttonGroupContext) {
    const {
      disabled: buttonGroupDisabled,
      orientation: buttonGroupOrientation,
      size: buttonGroupSize,
      variant: buttonGroupVariant,
    } = { ...buttonGroupContext };
    disabled = (disabled ?? buttonGroupDisabled);
    orientation = buttonGroupOrientation ?? defaultOrientation;
    // Use the default value if the value is null or undefined
    size = (size ?? buttonGroupSize) ?? defaultSize;
    variant = (variant ?? buttonGroupVariant) ?? defaultVariant;
  } else {
    // Use the default value if the value is null or undefined
    size = size ?? defaultSize;
    variant = variant ?? defaultVariant;
  }

  const attributes = {
    'aria-disabled': ariaAttr(disabled),

    // Only use `aria-selected` with these roles: `option`, `tab`, `menuitemradio`, `treeitem`, `gridcell`, `row`, `rowheader`, and `columnheader`.
    'data-selected': dataAttr(selected),

    type: 'button',

    // Disable the button if "disabled" is true
    disabled,

    // For button in the disabled state, just keep "pointer-events" and "tabIndex" as is.
    // For button in the selected state, set both "pointer-events: none" and "tabIndex: -1" to prevent the button receiving focus through sequential keyboard navigation.
    tabIndex: selected ? -1 : undefined,
  };

  const styleProps = useButtonStyle({
    isInButtonGroup: !!buttonGroupContext,
    orientation, // No default value if not used within `ButtonGroup`
    size,
    variant,
  });

  return (
    <ButtonBase
      ref={ref}
      as="button"
      {...attributes}
      {...rest}
      __sx={composeSx(styleProps, __sxProp)}
    />
  );
});

Button.displayName = 'Button';

export default Button;
