import { createTransitionStyle } from '@tonic-ui/utils';
import { ensureBoolean } from 'ensure-type';
import { equalWidthColumns } from '../shared/styles';
import { useTheme } from '../theme';

// ---------------- Default Button ----------------//
const defaultVariantStyle = ({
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
const ghostVariantStyle = () => {
  const style = secondaryVariantStyle({});
  const color = 'text.secondary';
  const hoverColor = 'text.accent';
  const activeColor = 'text.accent';

  return {
    ...style,
    borderColor: 'transparent',
    color,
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
}) => {
  // normal
  const backgroundColor = type === 'emphasis' ? 'red.600' : 'foreground.primary.enabled';
  const color = 'text.fixed.dark.accent';

  // hover
  const hoverBackgroundColor = type === 'emphasis' ? 'red.500' : 'foreground.primary.hovered';

  // active
  const activeBackgroundColor = type === 'emphasis' ? 'red.700' : 'foreground.primary.active';

  // disabled
  const disabledBackgroundColor = 'foreground.primary.disabled';
  const disabledColor = 'text.disabled';

  return {
    backgroundColor,
    borderColor: 'transparent',
    color,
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

const outerFocusRing = (token) => {
  const ring = (size, color) => `0 0 0 ${token.size(size).css()} ${token.color(color).css()}`;
  const inner = ring('1q', 'component.keyboardFocused.innerFocusRing');
  const outer = ring('2q', 'component.keyboardFocused.outerFocusRing');
  return `${inner}, ${outer}`;
};

const useButtonStyle = ({
  isInButtonGroup = false,
  size,
  variant,
}) => {
  const { token } = useTheme();
  const hasBorder = variant === 'outline' || variant === 'secondary';
  const px = hasBorder ? token.space('3x').sub(token.borderWidth(1)).css() : '3x';
  const baseStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    appearance: 'none',
    userSelect: 'none',
    whiteSpace: 'nowrap',
    borderStyle: 'solid',
    borderWidth: hasBorder ? 1 : 0,
    borderRadius: 'sm',
    px,
    ...(hasBorder && isInButtonGroup && {
      px: `var(--tonic-ui-button-px, ${px})`,
      py: 'var(--tonic-ui-button-py, 0px)',
    }),
    _focusVisible: {
      boxShadow: outerFocusRing(token),
      zIndex: 1,
      '@media (forced-colors: active)': {
        outline: '1px solid Highlight',
        outlineOffset: '1px',
      },
    },
    transition: createTransitionStyle(['background-color', 'border-color', 'color'], { duration: 200 }),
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
  }[variant]?.({ type: variant, isInButtonGroup });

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
const nonOutlined = 'button[data-variant]:not([data-variant="outline"], [data-variant="secondary"])';

// Hide the entire shared edge, including the corners of translucent borders.
const joinedOutlineStyle = (token, vertical, equalColumns) => {
  const width = token.borderWidth(1);
  const stroke = state => `inset 0 0 0 ${width.css()} ${token.color(`border.interactive.primary.${state}`).css()}`;
  const start = 'var(--tonic-ui-button-mask-start, 0px)';
  const end = 'var(--tonic-ui-button-mask-end, 0px)';
  const mask = direction => {
    const edge = `linear-gradient(to ${direction}, transparent ${start}, #000 ${start} calc(100% - ${end}), transparent 0)`;
    // Equal-width cells touch without overlapping. Keep both horizontal borders intact.
    const stroke = width.css();
    return equalColumns
      ? `${edge}, linear-gradient(#000 ${stroke}, transparent ${stroke} calc(100% - ${stroke}), #000 0)`
      : edge;
  };
  return {
    [`& > ${outlined} + ${outlined}`]: {
      ...(!equalColumns && { [vertical ? 'marginBlockStart' : 'marginInlineStart']: width.negate().css() }),
    },
    [`& > ${outlined}:has(+ ${outlined}):not(:enabled:hover, :focus-visible)`]: {
      '--tonic-ui-button-mask-end': width.css(),
    },
    [`& > ${outlined}:is(:enabled:hover, :focus-visible) + ${outlined}`]: {
      '--tonic-ui-button-mask-start': width.css(),
    },
    [`& > ${outlined}:has(+ ${outlined}), & > ${outlined} + ${outlined}`]: {
      // Paint a single translucent stroke, including the two 1px corners.
      '@media (forced-colors: none)': {
        '--tonic-ui-button-px': token.space('3x').css(),
        '--tonic-ui-button-py': width.css(),
        borderWidth: 0,
        boxShadow: stroke('enabled'),
        '&:disabled': { boxShadow: stroke('disabled') },
        '&:focus-visible': { boxShadow: `${stroke('enabled')}, ${outerFocusRing(token)}` },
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
      ...joinedOutlineStyle(token, vertical, equalColumns),
      '& > button:hover:not(:focus-visible)': { zIndex: 'auto' },
      [`& > ${nonOutlined}`]: {
        transition: createTransitionStyle(['background-color', 'color'], { duration: 200 }),
      },
      [`& > ${nonOutlined} + ${nonOutlined}`]: {
        [vertical ? 'borderBlockStartWidth' : 'borderInlineStartWidth']: 1,
        ...(vertical && { paddingBlockEnd: token.borderWidth(1).css() }),
        '&:where(:not(:focus-visible))': {
          backgroundClip: 'padding-box',
          borderColor: 'border.subtle',
          '&:is([data-variant="default"], [data-variant="neutral"])': { borderColor: 'foreground.tertiary.hovered' },
          '&:is([data-variant="primary"], [data-variant="solid"])': { borderColor: 'foreground.primary.hovered' },
          '&[data-variant="emphasis"]': { borderColor: 'red.500' },
        },
      },
      [`& > ${nonOutlined}:disabled + ${nonOutlined}:disabled`]: { borderColor: 'border.subtle' },
    }),
  };
};

export {
  useButtonStyle,
  useButtonBaseStyle,
  useButtonGroupStyle,
};
