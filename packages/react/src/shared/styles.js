/**
 * Shared base style for icon buttons.
 *
 * The `_disabled` block here only resets `color`. Consumers that define a
 * `_hover` background must add their own `_disabled` block to override it.
 *
 * Consumers:
 *
 * | Close Button      | Style hook                | Parent exposes `disabled`? | Passes `disabled` to `ButtonBase`? | Needs own `_disabled`? |
 * | ----------------- | ------------------------- | -------------------------- | ---------------------------------- | ---------------------- |
 * | AlertCloseButton  | useAlertCloseButtonStyle  | no                         | no                                 | no                     |
 * | DrawerCloseButton | useDrawerCloseButtonStyle | no                         | no                                 | no                     |
 * | ModalCloseButton  | useModalCloseButtonStyle  | no                         | no                                 | no                     |
 * | TagCloseButton    | useTagCloseButtonStyle    | yes (Tag)                  | yes                                | yes                    |
 * | ToastCloseButton  | useToastCloseButtonStyle  | no                         | no                                 | no                     |
 */
const useIconButtonStyle = ({
  color,
  size = '8x',
}) => {
  return {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: color,
    width: size,
    height: size,
    _disabled: {
      color: color,
    },
  };
};

const getFocusRingShadow = (token, variant) => {
  const ring = (size, color) => `inset 0 0 0 ${token.size(size).css()} ${token.color(color).css()}`;
  const outer = ring('1q', 'component.keyboardFocused.outerFocusRing');
  if (variant === 'ghost') {
    return outer;
  }
  const inner = ring('2q', 'component.keyboardFocused.innerFocusRing');
  const shadow = `${outer}, ${inner}`;
  return variant === 'secondary' ? `${shadow}, ${ring('3q', 'border.interactive.primary.enabled')}` : shadow;
};

// System colors preserve the keyboard indicator when forced colors suppress shadows.
// The inset offset keeps the indicator inside clipped groups.
const forcedColorsOutline = {
  outlineColor: 'Highlight',
  outlineOffset: '-1h',
  outlineStyle: 'solid',
  outlineWidth: 2,
};
const forcedColorsFocus = {
  '@media (forced-colors: active)': forcedColorsOutline,
};

export {
  forcedColorsFocus,
  forcedColorsOutline,
  getFocusRingShadow,
  useIconButtonStyle,
};
