import { createTransitionStyle } from '@tonic-ui/utils';
import { ensureBoolean } from 'ensure-type';
import { getFocusRingShadow } from '../shared/styles';
import { useTheme } from '../theme';

// ---------------- Default Button ----------------//
const defaultVariantStyle = ({
  theme,
  isInButtonGroup = false,
}) => {
  // normal
  const backgroundColor = isInButtonGroup
    ? 'foreground.tertiary.enabled'
    : 'foreground.secondary.enabled';
  const color = isInButtonGroup
    ? 'text.secondary'
    : 'text.accent';

  // hover
  const hoverBackgroundColor = isInButtonGroup
    ? 'foreground.tertiary.hovered'
    : 'foreground.secondary.hovered';
  const hoverColor = 'text.accent';

  // active
  const activeBackgroundColor = isInButtonGroup
    ? 'foreground.tertiary.active'
    : 'foreground.secondary.active';

  // focusVisible
  const focusVisibleBorderColor = 'component.keyboardFocused.outerFocusRing';
  const focusVisibleBoxShadow = getFocusRingShadow(theme.token);

  // disabled
  const disabledBackgroundColor = isInButtonGroup
    ? 'foreground.tertiary.disabled'
    : 'foreground.secondary.disabled';
  const disabledColor = 'text.disabled';

  // selected (only for ButtonGroup)
  const selectedBackgroundColor = 'foreground.tertiary.selected';
  const selectedColor = 'text.inverse.accent';

  return {
    backgroundColor,
    borderColor: 'transparent',
    color,
    _focusVisible: {
      borderColor: focusVisibleBorderColor,
      boxShadow: focusVisibleBoxShadow,
      // Bring overlapping border to front when focused
      zIndex: 1,
    },
    _hover: {
      backgroundColor: hoverBackgroundColor,
      color: hoverColor,
      // Use a higher z-index value to bring overlapping border to front when hovered
      zIndex: 2,
    },
    _active: {
      backgroundColor: activeBackgroundColor,
    },
    _disabled: {
      backgroundColor: disabledBackgroundColor,
      color: disabledColor,
      cursor: 'not-allowed',
    },
    // Only add _selected style when in ButtonGroup
    ...(isInButtonGroup && {
      _selected: {
        backgroundColor: selectedBackgroundColor,
        color: selectedColor,
        pointerEvents: 'none',
      },
    }),
  };
};

// ---------------- Secondary Button ----------------//
const secondaryVariantStyle = ({
  theme,
  isInButtonGroup = false,
}) => {
  // normal
  const borderColor = 'border.interactive.primary.enabled';
  const backgroundColor = 'foreground.subtle.enabled';
  const color = isInButtonGroup ? 'text.secondary' : 'text.accent';

  // hover
  const hoverBorderColor = 'border.interactive.primary.enabled';
  const hoverBackgroundColor = 'foreground.subtle.hovered';
  const hoverColor = 'text.accent';

  // active
  const activeBorderColor = 'border.interactive.primary.enabled';
  const activeBackgroundColor = 'foreground.subtle.active';
  const activeColor = 'text.accent';

  // focusVisible
  const focusVisibleBorderColor = 'component.keyboardFocused.outerFocusRing';
  const focusVisibleBoxShadow = getFocusRingShadow(theme.token, 'secondary');

  // disabled
  const disabledBorderColor = 'border.interactive.primary.disabled';
  const disabledBackgroundColor = 'foreground.subtle.disabled';
  const disabledColor = 'text.disabled';

  // selected (only for ButtonGroup)
  const selectedBorderColor = 'border.interactive.primary.enabled';
  const selectedBackgroundColor = 'foreground.subtle.selected';
  const selectedColor = 'text.accent';

  return {
    borderColor,
    backgroundColor,
    color,
    _focusVisible: {
      borderColor: focusVisibleBorderColor,
      boxShadow: focusVisibleBoxShadow,
      // Bring overlapping border to front when focused
      zIndex: 1,
    },
    _hover: {
      color: hoverColor,
      '&:not(:focus-visible)': {
        borderColor: hoverBorderColor,
      },
      backgroundColor: hoverBackgroundColor,
      // Use a higher z-index value to bring overlapping border to front when hovered
      zIndex: 2,
    },
    _active: {
      borderColor: activeBorderColor,
      backgroundColor: activeBackgroundColor,
      color: activeColor,
    },
    _disabled: {
      borderColor: disabledBorderColor,
      backgroundColor: disabledBackgroundColor,
      color: disabledColor,
      cursor: 'not-allowed',
    },
    // Only add _selected style when in ButtonGroup
    ...(isInButtonGroup && {
      _selected: {
        borderColor: selectedBorderColor,
        backgroundColor: selectedBackgroundColor,
        color: selectedColor,
        pointerEvents: 'none',
      },
    }),
  };
};

// ---------------- Ghost Button ----------------//
const ghostVariantStyle = ({
  theme,
}) => {
  const style = secondaryVariantStyle({
    theme,
  });
  const color = 'text.secondary';
  const hoverColor = 'text.accent';
  const activeColor = 'text.accent';

  // focusVisible
  const focusVisibleBorderColor = 'component.keyboardFocused.outerFocusRing';
  const focusVisibleBoxShadow = getFocusRingShadow(theme.token, 'ghost');

  return {
    ...style,
    borderColor: 'transparent',
    color,
    _focusVisible: {
      borderColor: focusVisibleBorderColor,
      boxShadow: focusVisibleBoxShadow,
      // Bring overlapping border to front when focused
      zIndex: 1,
    },
    _hover: {
      ...style._hover,
      color: hoverColor,
      '&:not(:focus-visible)': {
        borderColor: 'transparent',
      },
    },
    _disabled: {
      ...style._disabled,
      borderColor: 'transparent',
      cursor: 'not-allowed',
    },
    _active: {
      ...style._active,
      color: activeColor,
      borderColor: 'transparent',
    },
  };
};

// ---------------- Emphasis / Primary Button ----------------//
const fillColorVariantStyle = ({
  type, // 'emphasis' | 'primary' | 'solid'
  theme,
}) => {
  // normal
  const backgroundColor = type === 'emphasis' ? 'red.600' : 'foreground.primary.enabled';
  const color = 'text.fixed.dark.accent';

  // hover
  const hoverBackgroundColor = type === 'emphasis' ? 'red.500' : 'foreground.primary.hovered';

  // active
  const activeBackgroundColor = type === 'emphasis' ? 'red.700' : 'foreground.primary.active';

  // focusVisible
  const focusVisibleBorderColor = 'component.keyboardFocused.outerFocusRing';
  const focusVisibleBoxShadow = getFocusRingShadow(theme.token);

  // disabled
  const disabledBackgroundColor = 'foreground.primary.disabled';
  const disabledColor = 'text.disabled';

  return {
    backgroundColor,
    borderColor: 'transparent',
    color,
    _focusVisible: {
      borderColor: focusVisibleBorderColor,
      boxShadow: focusVisibleBoxShadow,
      // Bring overlapping border to front when focused
      zIndex: 1,
    },
    _hover: {
      backgroundColor: hoverBackgroundColor,
      // Use a higher z-index value to bring overlapping border to front when hovered
      zIndex: 2,
    },
    _active: {
      backgroundColor: activeBackgroundColor,
    },
    _disabled: {
      backgroundColor: disabledBackgroundColor,
      color: disabledColor,
      cursor: 'not-allowed',
    },
  };
};

const useButtonStyle = ({
  isInButtonGroup = false,
  orientation, // No default value if not specified
  size,
  variant,
}) => {
  const theme = useTheme();
  const borderWidth = 1;
  const px = '3x';
  const baseStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    appearance: 'none',
    userSelect: 'none',
    whiteSpace: 'nowrap',
    borderStyle: 'solid',
    borderWidth,
    borderRadius: 'sm',
    px: theme.token.space(px).sub(theme.token.borderWidth(borderWidth)).css(),
    transition: createTransitionStyle(['background-color', 'border-color', 'box-shadow', 'color'], { duration: 200 }),
  };
  const orientationStyle = {
    'horizontal': {
      _not: {
        ':first-of-type': {
          borderTopLeftRadius: 0,
          borderBottomLeftRadius: 0,
        },
        ':last-of-type': {
          borderTopRightRadius: 0,
          borderBottomRightRadius: 0,
        },
      },
    },
    'vertical': {
      _not: {
        ':first-of-type': {
          borderTopLeftRadius: 0,
          borderTopRightRadius: 0,
        },
        ':last-of-type': {
          borderBottomLeftRadius: 0,
          borderBottomRightRadius: 0,
        },
      },
    },
  }[orientation];
  const sizeStyle = {
    lg: {
      minHeight: '10x',
      fontSize: 'md',
      lineHeight: 'md',
    },
    md: {
      minHeight: '8x',
      fontSize: 'sm',
      lineHeight: 'sm',
    },
    sm: {
      minHeight: '6x',
      fontSize: 'sm',
      lineHeight: 'sm',
    },
  }[size];

  const variantStyle = {
    solid: fillColorVariantStyle,
    neutral: defaultVariantStyle,
    outline: secondaryVariantStyle,
    secondary: secondaryVariantStyle,
    ghost: ghostVariantStyle,
    emphasis: fillColorVariantStyle,
    primary: fillColorVariantStyle,
    default: defaultVariantStyle,
  }[variant]?.({ type: variant, theme, isInButtonGroup });

  return {
    ...baseStyle,
    ...orientationStyle,
    ...sizeStyle,
    ...variantStyle,
  };
};

const useButtonBaseStyle = ({ disabled }) => {
  return {
    appearance: 'none',
    backgroundColor: 'inherit',
    border: 'none',
    color: 'inherit',
    // Use the `disabled` prop to conditionally set the cursor to 'not-allowed', allowing for easy style overrides without using the specific "_disabled" style prop.
    cursor: ensureBoolean(disabled) ? 'not-allowed' : 'pointer',
    outline: 0,
    padding: 0,
  };
};

const useButtonGroupStyle = ({ equalWidth, orientation, tracks }) => {
  const orientationStyle = {
    vertical: {
      flexDirection: 'column',
    },
    horizontal: {
      flexDirection: 'row',
    },
  }[orientation];

  return {
    display: 'inline-flex',
    ...orientationStyle,
    ...(equalWidth && {
      display: 'inline-grid',
      gridAutoFlow: 'column',
      gridAutoColumns: 'minmax(0, 1fr)',
      ...(tracks.includes('auto') && { gridTemplateColumns: tracks.join(' ') }),
    }),
  };
};

export {
  useButtonStyle,
  useButtonBaseStyle,
  useButtonGroupStyle,
};
