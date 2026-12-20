const useEditableTagStyle = ({
  size,
  variant,
}) => {
  const baseStyle = {
    alignItems: 'center',
    borderColor: 'transparent',
    borderStyle: 'solid',
    borderWidth: '1q',
    borderRadius: 'sm',
    cursor: 'cursor',
    display: 'inline-flex',
    outline: 'none',
    pl: '2x',
    pr: '2x',
  };
  const sizeStyle = {
    sm: {
      fontSize: 'xs',
      lineHeight: 1,
      minHeight: '4x',
    },
    md: {
      fontSize: 'xs',
      lineHeight: 'xs',
      minHeight: '6x',
      py: '1h',
    },
    lg: {
      fontSize: 'md',
      lineHeight: 'md',
      minHeight: '8x',
      py: '1x',
    },
  }[size];
  const invalidBackgroundColor = 'foreground.negative.enabled';
  const hoverInvalidBackgroundColor = 'foreground.negative.hovered';
  const invalidColor = 'text.fixed.dark.accent';
  const variantStyle = {
    solid: {
      _hover: {
        '&:not([disabled])': {
          backgroundColor: 'foreground.secondary.hovered',
        },
      },
      _invalid: {
        backgroundColor: invalidBackgroundColor,
        color: invalidColor,
        '&:not([disabled]):hover': {
          backgroundColor: hoverInvalidBackgroundColor,
          color: invalidColor,
        },
      },
    },
    outline: {
      _hover: {
        '&:not([disabled])': {
          borderColor: 'border.primary',
          color: 'text.primary',
        },
      },
      _focus: {
        '&:hover:not([disabled])': {
          borderColor: 'border.interactive.primary.focused',
          color: 'text.primary',
        },
      },
      _invalid: {
        borderColor: invalidBackgroundColor,
        backgroundColor: invalidBackgroundColor,
        color: invalidColor,
        '&:not([disabled]):hover': {
          borderColor: hoverInvalidBackgroundColor,
          backgroundColor: hoverInvalidBackgroundColor,
          color: invalidColor,
        },
        '&:not([disabled]):focus:hover': {
          color: invalidColor,
        },
      },
    },
  }[variant];

  return {
    ...baseStyle,
    ...sizeStyle,
    ...variantStyle,
  };
};

export {
  useEditableTagStyle,
};
