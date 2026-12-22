import { forcedColorsFocus, useIconButtonStyle } from '../shared/styles';
import { useTheme } from '../theme';

const getSolidTagStyle = ({
  theme,
}) => {
  // Normal
  const backgroundColor = 'component.tags.foreground.gray';
  const color = 'text.primary';
  const focusVisibleOutlineColor = 'component.keyboardFocused.outerFocusRing';

  // Disable
  const disabledBackgroundColor = 'foreground.tertiary.disabled';
  const disabledColor = 'text.disabled';

  // Invalid
  const invalidBackgroundColor = 'foreground.negative.enabled';
  const invalidColor = 'text.fixed.dark.accent';

  return {
    backgroundColor,
    color,
    _focusVisible: {
      outlineColor: focusVisibleOutlineColor,
      outlineOffset: '-1h',
      outlineStyle: 'solid',
      outlineWidth: '1h',
      ...forcedColorsFocus,
    },
    _invalid: {
      _hover: {
        color: invalidColor,
        backgroundColor: invalidBackgroundColor,
      },
      backgroundColor: invalidBackgroundColor,
      color: invalidColor,
    },
    _disabled: {
      backgroundColor: disabledBackgroundColor,
      color: disabledColor,
      cursor: 'not-allowed',
    },
  };
};

const getOutlineTagStyle = ({
  theme,
}) => {
  // Normal
  const borderColor = 'component.tags.border.gray';
  const color = 'component.tags.onBackground.gray';
  const focusVisibleOutlineColor = 'component.keyboardFocused.outerFocusRing';

  // Disable
  const disabledColor = 'text.disabled';
  const disabledBorderColor = 'foreground.tertiary.disabled';
  // Invalid
  const invalidBorderColor = 'foreground.negative.enabled';
  const invalidColor = 'text.fixed.dark.primary';

  return {
    borderColor,
    color,
    _focusVisible: {
      outlineColor: focusVisibleOutlineColor,
      outlineOffset: '-1h',
      outlineStyle: 'solid',
      outlineWidth: '1h',
      ...forcedColorsFocus,
    },
    _invalid: {
      borderColor: invalidBorderColor,
      color: invalidColor,
      _hover: {
        color: invalidColor,
        borderColor: invalidBorderColor,
      },
    },
    _disabled: {
      color: disabledColor,
      cursor: 'not-allowed',
      borderColor: disabledBorderColor,
    },
  };
};

const useTagStyle = ({
  size,
  variant,
}) => {
  const theme = useTheme();
  const { token } = theme;
  const borderWidth = '1q';
  const px = '2x';
  const $borderWidth = token.size(borderWidth);
  const baseStyle = {
    alignItems: 'center',
    borderColor: 'transparent',
    borderRadius: 'calc(infinity * 1px)', // creates a fully rounded (pill) shape
    borderStyle: 'solid',
    borderWidth,
    display: 'inline-flex',
    position: 'relative',
    px: token.space(px).sub($borderWidth).css(),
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
      py: token.space('1h').sub($borderWidth).css(),
    },
    lg: {
      fontSize: 'md',
      lineHeight: 'md',
      minHeight: '8x',
      py: token.space('1x').sub($borderWidth).css(),
    },
  }[size];
  const variantStyle = {
    'solid': getSolidTagStyle({ theme }),
    'outline': getOutlineTagStyle({ theme }),
  }[variant];

  return {
    ...baseStyle,
    ...sizeStyle,
    ...variantStyle,
  };
};

const useTagCloseButtonStyle = ({
  isClosable,
}) => {
  const color = 'text.secondary';
  const hoverColor = 'text.accent';
  const hoverBackgroundColor = 'foreground.subtle.hovered';
  const focusVisibleOutlineColor = 'component.keyboardFocused.outerFocusRing';
  const disabledColor = 'text.disabled';
  const size = '4x';
  const iconButtonStyle = useIconButtonStyle({ color, size });

  const baseStyle = {
    ...iconButtonStyle,
    // Set the background color to transparent to prevent the parent opacity from being applied twice
    backgroundColor: 'transparent',
    _disabled: {
      backgroundColor: 'transparent',
      color: disabledColor,
      cursor: 'not-allowed',
    },
    _focusVisible: {
      outlineColor: focusVisibleOutlineColor,
      outlineOffset: '-1q',
      outlineStyle: 'solid',
      outlineWidth: '1q',
      ...forcedColorsFocus,
    },
    _hover: {
      // The close button applies a background color when hovered
      backgroundColor: hoverBackgroundColor,
      color: hoverColor,
    },
  };

  if (isClosable) {
    return {
      ...baseStyle,
      ml: '2x',
    };
  }

  return baseStyle;
};

export {
  useTagStyle,
  useTagCloseButtonStyle,
};
