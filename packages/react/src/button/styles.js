import { createTransitionStyle } from '@tonic-ui/utils';
import { ensureBoolean } from 'ensure-type';
import { equalWidthColumns, getFocusRingShadow } from '../shared/styles';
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
  size,
  variant,
}) => {
  const theme = useTheme();
  const borderWidth = 1;
  const px = theme.token.space('3x').sub(theme.token.borderWidth(borderWidth)).css();
  const groupedOutline = isInButtonGroup && (variant === 'outline' || variant === 'secondary');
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
    // Keep group defaults at Button specificity so consumer sx still wins.
    px: groupedOutline ? `var(--tonic-ui-button-px, ${px})` : px,
    ...(groupedOutline && { py: 'var(--tonic-ui-button-py, 0px)' }),
    transition: createTransitionStyle(['background-color', 'border-color', 'box-shadow', 'color'], { duration: 200 }),
  };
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

const outlined = 'button:is([data-variant="outline"], [data-variant="secondary"])';
const nonOutlined = `button:not(:where(${outlined}))`;
const filled = '[data-variant="solid"], [data-variant="primary"], [data-variant="emphasis"]';
const neutral = '[data-variant="neutral"], [data-variant="default"], [data-variant="ghost"]';

// Hide the entire shared edge, including the corners of translucent borders.
const joinedOutlineStyle = (token, vertical) => {
  const width = token.borderWidth(1);
  const stroke = state => `inset 0 0 0 ${width.css()} ${token.color(`border.interactive.primary.${state}`).css()}`;
  const start = 'var(--tonic-ui-button-mask-start, 0px)';
  const end = 'var(--tonic-ui-button-mask-end, 0px)';
  const mask = direction => `linear-gradient(to ${direction}, transparent ${start}, #000 ${start} calc(100% - ${end}), transparent 0)`;
  return {
    [`& > ${outlined} + ${outlined}`]: {
      [vertical ? 'marginBlockStart' : 'marginInlineStart']: width.negate().css(),
    },
    [`& > ${outlined}:has(+ ${outlined}):not(:enabled:hover)`]: {
      '--tonic-ui-button-mask-end': width.css(),
    },
    [`& > ${outlined}:enabled:hover + ${outlined}`]: {
      '--tonic-ui-button-mask-start': width.css(),
    },
    [`& > ${outlined}:has(+ ${outlined}), & > ${outlined} + ${outlined}`]: {
      // Keep the same box on focus. The inset ring also covers the space
      // occupied by the native border in forced colors mode.
      '@media (forced-colors: none)': {
        '--tonic-ui-button-px': token.space('3x').css(),
        '--tonic-ui-button-py': width.css(),
        borderWidth: 0,
        boxShadow: stroke('enabled'),
        '&:disabled': { boxShadow: stroke('disabled') },
        '&:focus-visible': { boxShadow: getFocusRingShadow(token, 'secondary', width) },
      },
      '&:not(:focus-visible)': {
        maskImage: mask(vertical ? 'bottom' : 'right'),
        ...(!vertical && { '&:dir(rtl)': { maskImage: mask('left') } }),
      },
    },
  };
};

const useButtonGroupStyle = ({ equalWidth, layout, orientation }) => {
  const { token } = useTheme();
  const vertical = orientation === 'vertical';
  const equalColumns = equalWidth && !vertical;
  const style = {
    display: 'inline-flex',
    flexDirection: vertical ? 'column' : 'row',
    ...(equalColumns && equalWidthColumns),
  };
  if (layout === 'separate') {
    return { ...style, gap: '2x' };
  }

  const joined = layout === 'joined';
  const radius = joined ? 0 : 'xs';
  return {
    ...style,
    gap: joined ? 0 : '1h',
    '& > button:not(:first-of-type)': {
      borderStartStartRadius: radius,
      [vertical ? 'borderStartEndRadius' : 'borderEndStartRadius']: radius,
    },
    '& > button:not(:last-of-type)': {
      borderEndEndRadius: radius,
      [vertical ? 'borderEndStartRadius' : 'borderStartEndRadius']: radius,
    },
    ...(joined && {
      // Negative margins enlarge stretched grid items. Keep the border box intact instead.
      ...(equalColumns
        ? {
            [`& > ${outlined} + ${outlined}:not(:focus-visible)`]: {
              borderInlineStartColor: 'transparent',
            },
          }
        : joinedOutlineStyle(token, vertical)),
      [`& > ${nonOutlined} + button:is(${neutral}, ${filled}):not(:focus-visible)`]: {
        position: 'relative',
        // Paint across the border box without the diagonal join between border edges.
        '&::before': {
          content: '""',
          position: 'absolute',
          pointerEvents: 'none',
          backgroundColor: 'border.subtle',
          inset: token.borderWidth(1).negate().css(),
          [vertical ? 'blockSize' : 'inlineSize']: '1q',
        },
        [`&:is(${filled})::before`]: {
          backgroundColor: 'color-mix(in srgb, currentColor 40%, transparent)',
        },
      },
    }),
  };
};

export {
  useButtonStyle,
  useButtonBaseStyle,
  useButtonGroupStyle,
};
