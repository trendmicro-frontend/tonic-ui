import { createTransitionStyle } from '@tonic-ui/utils';
import { useTheme } from '../theme';
import useInputGroup from './useInputGroup';
import {
  VARIANT_OUTLINE,
  VARIANT_FILLED,
  VARIANT_FLUSH,
  VARIANT_UNSTYLED,
} from './constants';

const color = 'text.primary';
const disabledColor = 'text.disabled';
const borderColor = 'border.interactive.primary.enabled';
const hoverBorderColor = 'border.interactive.primary.hovered';
const focusBorderColor = 'border.interactive.primary.focused';
const disabledBorderColor = 'border.interactive.primary.disabled';
const invalidBorderColor = 'border.interactive.negative.enabled';

const backgroundColor = 'foreground.subtle.enabled';
const hoverBackgroundColor = 'foreground.subtle.hovered';
const disabledBackgroundColor = 'foreground.subtle.disabled';

const placeholderColor = 'text.tertiary';

/**
 * Input
 */

const getInputOutlineStyle = () => {
  const _disabledStyle = {
    color: disabledColor,
    backgroundColor: disabledBackgroundColor,
    borderColor: disabledBorderColor,
    cursor: 'not-allowed',
  };
  const _focusStyle = {
    borderColor: focusBorderColor,
    // Bring overlapping border to front when focused
    zIndex: 1,
  };
  const _hoverStyle = {
    borderColor: hoverBorderColor,
    backgroundColor: hoverBackgroundColor,
    // Use a higher z-index value to bring overlapping border to front when hovered
    zIndex: 2,
  };
  const _invalidStyle = {
    borderColor: invalidBorderColor,
    '&:focus:hover': {
      borderColor: focusBorderColor,
    },
    '&:hover': {
      borderColor: invalidBorderColor,
    },
  };
  const _validStyle = {
    // XXX - border color for valid input is not defined
  };
  const __placeholderStyle = {
    color: placeholderColor,
    // Override Firefox's unusual default opacity
    opacity: 1,
  };

  return {
    backgroundColor,
    borderStyle: 'solid',
    borderWidth: '1q',
    borderColor,
    borderRadius: 'sm',
    color,
    _disabled: {
      ...(_disabledStyle),
      __placeholder: {
        color: disabledColor,
      },
    },
    _focus: _focusStyle,
    _hover: _hoverStyle,
    _invalid: _invalidStyle,
    _valid: _validStyle,
    __placeholder: __placeholderStyle,
  };
};

const getInputFilledStyle = () => {
  const outlineStyle = getInputOutlineStyle();
  const backgroundColor = 'foreground.secondary.enabled';

  return {
    ...outlineStyle,
    backgroundColor,
    _hover: {
      ...outlineStyle._hover,
      backgroundColor,
    }
  };
};

const getInputFlushStyle = () => {
  const _disabledStyle = {
    color: disabledColor,
    backgroundColor: disabledBackgroundColor,
    borderBottomColor: disabledBorderColor,
    cursor: 'not-allowed',
  };
  const _focusStyle = {
    borderBottomColor: focusBorderColor,
    // Bring overlapping border to front when focused
    zIndex: 1,
  };
  const _hoverStyle = {
    borderBottomColor: hoverBorderColor,
    // Use a higher z-index value to bring overlapping border to front when hovered
    zIndex: 2,
  };
  const _invalidStyle = {
    borderBottomColor: invalidBorderColor,
    '&:focus:hover': {
      borderBottomColor: focusBorderColor,
    },
    '&:hover': {
      borderBottomColor: invalidBorderColor,
    },
  };
  const _validStyle = {
    // XXX - border color for valid input is not defined
  };
  const __placeholderStyle = {
    color: placeholderColor,
    // Override Firefox's unusual default opacity
    opacity: 1,
  };

  return {
    backgroundColor,
    borderBottom: 1,
    borderBottomColor: borderColor,
    color,
    _disabled: {
      ...(_disabledStyle),
      __placeholder: {
        color: disabledColor,
      },
    },
    _focus: _focusStyle,
    _hover: _hoverStyle,
    _invalid: _invalidStyle,
    _valid: _validStyle,
    __placeholder: __placeholderStyle,
  };
};

const getInputUnstyledStyle = () => {
  return {
    backgroundColor,
    border: 0,
    color,
  };
};

const getInputVariantStyle = variant => {
  if (variant === VARIANT_OUTLINE) {
    return getInputOutlineStyle();
  }

  if (variant === VARIANT_FILLED) {
    return getInputFilledStyle();
  }

  if (variant === VARIANT_FLUSH) {
    return getInputFlushStyle();
  }

  if (variant === VARIANT_UNSTYLED) {
    return getInputUnstyledStyle();
  }

  return {};
};

/**
 * InputControl
 */

const getInputControlOutlineStyle = inputState => {
  const _disabledStyle = {
    color: disabledColor,
    backgroundColor: disabledBackgroundColor,
    borderColor: disabledBorderColor,
    cursor: 'not-allowed',
  };
  const _focusStyle = {
    borderColor: focusBorderColor,
    // Bring overlapping border to front when focused
    zIndex: 1,
  };
  const _hoverStyle = {
    borderColor: hoverBorderColor,
    // Use a higher z-index value to bring overlapping border to front when hovered
    zIndex: 2,
  };
  const _invalidStyle = {
    borderColor: invalidBorderColor,
  };
  const _validStyle = {
    // XXX - border color for valid input is not defined
  };
  const __placeholderStyle = {
    color: placeholderColor,
    // Override Firefox's unusual default opacity
    opacity: 1,
  };

  const inputStateStyle = (() => {
    const { disabled, focused, valid } = { ...inputState };

    if ((disabled !== undefined) && (!!disabled)) {
      return {
        _disabled: undefined,
        _focus: undefined,
        _hover: undefined,
        _invalid: undefined,
        _valid: undefined,
        ..._disabledStyle,
        __placeholder: {
          color: disabledColor,
        },
      };
    }

    return {
      ...((focused !== undefined && !!focused) && _focusStyle),
      ...((valid !== undefined) && (!!valid ? _validStyle : _invalidStyle)),
    };
  })();

  return {
    backgroundColor,
    borderStyle: 'solid',
    borderWidth: '1q',
    borderColor,
    borderRadius: 'sm',
    color,
    _disabled: {
      ...(_disabledStyle),
      __placeholder: {
        color: disabledColor,
      },
    },
    _focus: _focusStyle,
    _hover: _hoverStyle,
    _invalid: _invalidStyle,
    _valid: _validStyle,
    __placeholder: __placeholderStyle,

    // This may override _disabled, _focus, _hover, _invalid, _valid when necessary
    ...inputStateStyle,
  };
};

const getInputControlFilledStyle = inputState => {
  const outlineStyle = getInputControlOutlineStyle(inputState);
  const backgroundColor = 'foreground.secondary.enabled';

  return {
    ...outlineStyle,
    backgroundColor,
    _hover: {
      ...outlineStyle._hover,
      backgroundColor,
    }
  };
};

const getInputControlFlushStyle = inputState => {
  const _disabledStyle = {
    color: disabledColor,
    backgroundColor: disabledBackgroundColor,
    borderBottomColor: disabledBorderColor,
    cursor: 'not-allowed',
  };
  const _focusStyle = {
    borderBottomColor: focusBorderColor,
    // Bring overlapping border to front when focused
    zIndex: 1,
  };
  const _hoverStyle = {
    borderBottomColor: hoverBorderColor,
    // Use a higher z-index value to bring overlapping border to front when hovered
    zIndex: 2,
  };
  const _invalidStyle = {
    borderBottomColor: invalidBorderColor,
  };
  const _validStyle = {
    // XXX - border color for valid input is not defined
  };
  const __placeholderStyle = {
    color: placeholderColor,
    // Override Firefox's unusual default opacity
    opacity: 1,
  };

  const inputStateStyle = (() => {
    const { disabled, focused, valid } = { ...inputState };

    if ((disabled !== undefined) && (!!disabled)) {
      return {
        _disabled: undefined,
        _focus: undefined,
        _hover: undefined,
        _invalid: undefined,
        _valid: undefined,
        ..._disabledStyle,
        __placeholder: {
          color: disabledColor,
        },
      };
    }

    return {
      ...((focused !== undefined && !!focused) && _focusStyle),
      ...((valid !== undefined) && (!!valid ? _validStyle : _invalidStyle)),
    };
  })();

  return {
    backgroundColor,
    borderBottom: 1,
    borderBottomColor: borderColor,
    color,
    _disabled: {
      ...(_disabledStyle),
      __placeholder: {
        color: disabledColor,
      },
    },
    _focus: _focusStyle,
    _hover: _hoverStyle,
    _invalid: _invalidStyle,
    _valid: _validStyle,
    __placeholder: __placeholderStyle,

    // This may override _disabled, _focus, _hover, _invalid, _valid when necessary
    ...inputStateStyle,
  };
};

const getInputControlUnstyledStyle = inputState => {
  return {
    backgroundColor,
    border: 0,
    color,
  };
};

const getInputControlVariantStyle = ({
  inputState,
  variant,
}) => {
  if (variant === VARIANT_OUTLINE) {
    return getInputControlOutlineStyle(inputState);
  }

  if (variant === VARIANT_FILLED) {
    return getInputControlFilledStyle(inputState);
  }

  if (variant === VARIANT_FLUSH) {
    return getInputControlFlushStyle(inputState);
  }

  if (variant === VARIANT_UNSTYLED) {
    return getInputControlUnstyledStyle(inputState);
  }

  return {};
};

/**
 * InputGroup
 */

const getInputGroupAddonOutlineStyle = () => {
  return {
    borderStyle: 'solid',
    borderWidth: '1q',
    borderColor,
    borderRadius: 'sm',
    color,
  };
};

const getInputGroupAddonFilledStyle = () => {
  const backgroundColor = 'foreground.secondary.enabled';

  return {
    ...getInputGroupAddonOutlineStyle(),
    backgroundColor,
  };
};

const getInputGroupAddonFlushStyle = () => {
  const borderColor = 'transparent';

  return {
    borderBottom: 1,
    borderBottomColor: borderColor,
    color,
  };
};

const getInputGroupAddonUnstyledStyle = () => {
  return {
    border: 0,
    borderRadius: 0,
    color,
  };
};

const getInputGroupAddonVariantStyle = variant => {
  if (variant === VARIANT_OUTLINE) {
    return getInputGroupAddonOutlineStyle();
  }

  if (variant === VARIANT_FILLED) {
    return getInputGroupAddonFilledStyle();
  }

  if (variant === VARIANT_FLUSH) {
    return getInputGroupAddonFlushStyle();
  }

  if (variant === VARIANT_UNSTYLED) {
    return getInputGroupAddonUnstyledStyle();
  }

  return {};
};

const useInputStyle = ({
  size,
  variant,
  inputGroup,
}) => {
  const hasBorder = variant === VARIANT_OUTLINE || variant === VARIANT_FILLED;
  const { token } = useTheme();
  const px = '3x';
  const borderWidth = '1q';
  const borderedPaddingX = hasBorder ? token.space(px).sub(token.borderWidth(borderWidth)).css() : undefined;
  const baseStyle = {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    transition: createTransitionStyle('border-color', { duration: 200 }),
    width: '100%',
  };
  const sizeStyle = (() => {
    const _style = {
      'sm': {
        fontSize: 'sm',
        lineHeight: 'sm',
        height: '6x',
      },
      'md': {
        fontSize: 'sm',
        lineHeight: 'sm',
        height: '8x',
      },
      'lg': {
        fontSize: 'md',
        lineHeight: 'md',
        height: '10x',
      },
    }[size];

    // Do not override the height if the input variant is `unstyled`
    if (variant === VARIANT_UNSTYLED) {
      _style.height = undefined;
    }

    // Adjust the padding based on the input variant
    if (hasBorder) {
      _style.px = borderedPaddingX;
    } else if (variant === VARIANT_FLUSH) {
      // Set no padding
    }

    return _style;
  })();
  const variantStyle = getInputVariantStyle(variant);

  const combinedStyle = {
    ...baseStyle,
    ...sizeStyle,
    ...variantStyle,
  };

  // In a group, prepend the in-group corner/margin adjustments. They are nested-selector
  // rules (`&:not(:first-child)` etc.) that win by specificity regardless of order; group is
  // kept first to mirror its original lower tier (it sat on `__sx` below the variant base).
  if (inputGroup) {
    return [getInputGroupSx({ variant, token }), combinedStyle];
  }

  return combinedStyle;
};

const useInputAdornmentStyle = () => {
  return {
    flex: 'none',
    px: '3x',
  };
};

const useInputBaseStyle = () => {
  return {
    appearance: 'none',
    backgroundColor: 'inherit',
    border: 'none',
    color: 'inherit',
    outline: 0,
    padding: 0,
  };
};

const getGroupOverlap = (token, variant) => (
  variant === VARIANT_OUTLINE || variant === VARIANT_FILLED
    ? token.borderWidth('1q').scale(-1).css()
    : 0
);

const getInputGroupSx = ({ variant, token }) => {
  return {
    '&:not(:first-child)': {
      borderTopLeftRadius: 0,
      borderBottomLeftRadius: 0,
    },
    '&:not(:last-child)': {
      borderTopRightRadius: 0,
      borderBottomRightRadius: 0,
    },
    // adjacent sibling
    '&+&': {
      marginLeft: getGroupOverlap(token, variant),
    },
  };
};

const useInputGroupStyle = () => {
  return {
    position: 'relative',
    display: 'flex',
    alignItems: 'stretch',
    width: '100%',
  };
};

const useInputGroupAddonStyle = ({
  size,
  variant,
}) => {
  const hasBorder = variant === VARIANT_OUTLINE || variant === VARIANT_FILLED;
  const { token } = useTheme();
  const px = '3x';
  const borderWidth = '1q';
  const borderedPaddingX = hasBorder ? token.space(px).sub(token.borderWidth(borderWidth)).css() : undefined;
  const baseStyle = {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    outline: 0,
  };
  const sizeStyle = (() => {
    const _style = {
      'sm': {
        fontSize: 'sm',
        lineHeight: 'sm',
        height: '6x',
      },
      'md': {
        fontSize: 'sm',
        lineHeight: 'sm',
        height: '8x',
      },
      'lg': {
        fontSize: 'md',
        lineHeight: 'md',
        height: '10x',
      },
    }[size];

    // Do not override the height if the input variant is `unstyled`
    if (variant === VARIANT_UNSTYLED) {
      _style.height = undefined;
    }

    // Adjust the padding based on the input variant
    if (hasBorder) {
      _style.px = borderedPaddingX;
    } else if (variant === VARIANT_FLUSH) {
      _style.px = px;
    }

    return _style;
  })();
  const variantStyle = getInputGroupAddonVariantStyle(variant);

  return {
    ...baseStyle,
    ...sizeStyle,
    ...variantStyle,
  };
};

const useGroupOverlap = () => {
  const { token } = useTheme();
  const group = useInputGroup();
  return getGroupOverlap(token, group?.variant);
};

const useInputGroupAppendStyle = () => {
  const childRadiusStyle = {
    '& > *:first-of-type': {
      borderTopLeftRadius: 0,
      borderBottomLeftRadius: 0,
    },
    '&:not(:last-child) > *:first-of-type': {
      borderTopRightRadius: 0,
      borderBottomRightRadius: 0,
    },
  };
  const layoutStyle = {
    display: 'flex',
    ml: useGroupOverlap(),
  };

  return {
    ...childRadiusStyle,
    ...layoutStyle,
  };
};

const useInputGroupPrependStyle = () => {
  const childRadiusStyle = {
    '& > *:first-of-type': {
      borderTopRightRadius: 0,
      borderBottomRightRadius: 0,
    },
    '&:not(:first-of-type) > *:first-of-type': {
      borderTopLeftRadius: 0,
      borderBottomLeftRadius: 0,
    },
  };
  const layoutStyle = {
    display: 'flex',
    mr: useGroupOverlap(),
  };

  return {
    ...childRadiusStyle,
    ...layoutStyle,
  };
};

const useInputControlBaseStyle = ({
  inputState,
  size,
  variant,
  inputGroup,
}) => {
  const { token } = useTheme();
  // Invalid/focus border-color overrides via `:has()`. `outline`/`filled` color the full
  // border; `flush` colors only the bottom border; other variants get nothing.
  const baseSx = {
    [VARIANT_OUTLINE]: {
      '&:has(> input:focus:invalid), &:has(> input:focus[aria-invalid=true])': {
        borderColor: focusBorderColor,
      },
      '&:hover:has(> input:invalid), &:hover:has(> input[aria-invalid=true])': {
        borderColor: invalidBorderColor,
      },
      '&:hover:has(> input:focus:invalid), &:hover:has(> input:focus[aria-invalid=true])': {
        borderColor: focusBorderColor,
      },
    },
    [VARIANT_FILLED]: {
      '&:has(> input:focus:invalid), &:has(> input:focus[aria-invalid=true])': {
        borderColor: focusBorderColor,
      },
      '&:hover:has(> input:invalid), &:hover:has(> input[aria-invalid=true])': {
        borderColor: invalidBorderColor,
      },
      '&:hover:has(> input:focus:invalid), &:hover:has(> input:focus[aria-invalid=true])': {
        borderColor: focusBorderColor,
      },
    },
    [VARIANT_FLUSH]: {
      '&:has(> input:focus:invalid), &:has(> input:focus[aria-invalid=true])': {
        borderBottomColor: focusBorderColor,
      },
      '&:hover:has(> input:invalid), &:hover:has(> input[aria-invalid=true])': {
        borderBottomColor: invalidBorderColor,
      },
      '&:hover:has(> input:focus:invalid), &:hover:has(> input:focus[aria-invalid=true])': {
        borderBottomColor: focusBorderColor,
      },
    },
  }[variant];
  const baseStyle = {
    display: 'flex',
    alignItems: 'center',
    outline: 0,
    position: 'relative',
    transition: createTransitionStyle('border-color', { duration: 200 }),
  };
  const sizeStyle = (() => {
    const _style = {
      'sm': {
        fontSize: 'sm',
        lineHeight: 'sm',
        height: '6x',
      },
      'md': {
        fontSize: 'sm',
        lineHeight: 'sm',
        height: '8x',
      },
      'lg': {
        fontSize: 'md',
        lineHeight: 'md',
        height: '10x',
      },
    }[size];

    // Do not override the height if the input variant is `unstyled`
    if (variant === VARIANT_UNSTYLED) {
      _style.height = undefined;
    }

    return _style;
  })();
  const variantStyle = getInputControlVariantStyle({ inputState, variant });

  const baseStyleProps = {
    ...baseStyle,
    ...sizeStyle,
    ...variantStyle,
  };

  return [
    baseSx,
    ...(inputGroup ? [getInputGroupSx({ variant, token })] : []),
    baseStyleProps,
  ];
};

const useInputControlInputStyle = ({
  inputState,
  size,
  variant,
  startAdornment,
  endAdornment,
}) => {
  const hasBorder = variant === VARIANT_OUTLINE || variant === VARIANT_FILLED;
  const { token } = useTheme();
  const px = '3x';
  const borderWidth = '1q';
  const borderedPaddingX = hasBorder ? token.space(px).sub(token.borderWidth(borderWidth)).css() : undefined;
  const baseStyle = {
    cursor: inputState?.disabled ? 'not-allowed' : undefined,
    width: '100%',
  };
  const sizeStyle = (() => {
    const _style = {
      'sm': {
        fontSize: 'sm',
        lineHeight: 'sm',
      },
      'md': {
        fontSize: 'sm',
        lineHeight: 'sm',
      },
      'lg': {
        fontSize: 'md',
        lineHeight: 'md',
      },
    }[size];

    // Adjust the padding based on the input variant
    if (hasBorder) {
      _style.px = borderedPaddingX;
    }

    // Adjust padding based on the input adornments
    if (startAdornment && endAdornment) {
      _style.px = undefined;
    }
    if (startAdornment && !endAdornment) {
      _style.pr = _style.px;
      _style.px = undefined;
    }
    if (!startAdornment && endAdornment) {
      _style.pl = _style.px;
      _style.px = undefined;
    }

    return _style;
  })();

  return {
    ...baseStyle,
    ...sizeStyle,
  };
};

export {
  getInputGroupSx,
  useInputStyle,
  useInputAdornmentStyle,
  useInputBaseStyle,
  useInputControlBaseStyle,
  useInputControlInputStyle,
  useInputGroupStyle,
  useInputGroupAddonStyle,
  useInputGroupAppendStyle,
  useInputGroupPrependStyle,
};
