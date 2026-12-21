import { createTransitionStyle } from '@tonic-ui/utils';
import { useTheme } from '../theme';

const color = 'text.primary';
const disabledColor = 'text.disabled';
const focusBorderColor = 'border.interactive.primary.focused';
const invalidBorderColor = 'border.interactive.negative.enabled';

const getOutlinedStyle = (filled = false) => {
  const backgroundColor = filled ? 'foreground.secondary.enabled' : 'foreground.subtle.enabled';
  return {
    backgroundColor,
    borderStyle: 'solid',
    borderWidth: '1q',
    borderColor: 'border.interactive.primary.enabled',
    color,
    _hover: {
      borderColor: 'border.interactive.primary.hovered',
      backgroundColor: filled ? backgroundColor : 'foreground.subtle.hovered',
    },
    _focus: {
      borderColor: focusBorderColor,
    },
    _disabled: {
      color: disabledColor,
      borderColor: 'border.interactive.primary.disabled',
      backgroundColor: 'foreground.subtle.disabled',
      cursor: 'not-allowed',
      '& option, & optgroup': {
        color: 'inherit',
      },
    },
    _valid: {
      // XXX - border color for valid input is not defined
    },
    _invalid: {
      borderColor: invalidBorderColor,
      '&:focus:hover': {
        borderColor: focusBorderColor,
      },
      '&:hover': {
        borderColor: invalidBorderColor,
      },
    },
    __placeholder: {
      color: 'text.tertiary',
      // Override Firefox's unusual default opacity
      opacity: 1,
    },
  };
};

const getUnstyledStyle = () => {
  return {
    backgroundColor: 'transparent',
    color,
    border: 0,
    borderRadius: 0,
    height: undefined,
    px: undefined,
    py: undefined,
  };
};

const getIconWrapperProps = () => {
  return {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    right: 0,
    top: 0,
    height: '100%',
    pointerEvents: 'none',
    color: 'inherit',
    pr: '3x',
    pl: '1x',
    _disabled: {
      color: disabledColor,
    },
  };
};

const useSelectStyle = ({
  variant,
  multiple,
}) => {
  const { token } = useTheme();
  const py = '3h';
  const borderWidth = '1q';
  const sizeStyle = (() => {
    const defaultSize = 'md';
    const style = {
      'md': {
        borderRadius: 'sm',
        fontSize: 'sm',
        lineHeight: 'sm',
        pl: '3x',
        pr: '8x',
        py: token.space(py).sub(token.borderWidth(borderWidth)).css(),
        width: '100%',
      },
    }[defaultSize];
    return style;
  })();
  const variantStyle = (() => {
    if (variant === 'outline' || variant === 'filled') {
      return getOutlinedStyle(variant === 'filled');
    }
    if (variant === 'unstyled') {
      return getUnstyledStyle();
    }
    return {};
  })();
  const baseStyle = {
    appearance: 'none',
    border: 'none',
    color: 'inherit',
    outline: 0,
    padding: 0,
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    transition: createTransitionStyle('border-color', { duration: 200 }),
  };

  if (multiple) {
    variantStyle.height = undefined;
    variantStyle.px = undefined;
  }

  return {
    ...baseStyle,
    ...sizeStyle,
    ...variantStyle,
  };
};

const useOptionStyle = () => ({
  backgroundColor: 'background.highest',
  color,
});

const useOptionGroupStyle = () => {
  const optionStyle = useOptionStyle();

  return {
    ...optionStyle,
    fontWeight: 'semibold',
  };
};

export {
  getIconWrapperProps,
  useSelectStyle,
  useOptionStyle,
  useOptionGroupStyle,
};
