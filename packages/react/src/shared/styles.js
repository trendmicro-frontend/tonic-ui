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

const getFocusRingShadow = (token, variant, offset) => {
  const ring = (size, color) => {
    const spread = token.size(size);
    return `inset 0 0 0 ${(offset ? spread.add(offset) : spread).css()} ${token.color(color).css()}`;
  };
  const outer = ring('1q', 'component.keyboardFocused.outerFocusRing');
  if (variant === 'ghost') {
    return outer;
  }
  const inner = ring('2q', 'component.keyboardFocused.innerFocusRing');
  const shadow = `${outer}, ${inner}`;
  return variant === 'secondary' ? `${shadow}, ${ring('3q', 'border.interactive.primary.enabled')}` : shadow;
};

const equalWidthColumns = {
  display: 'inline-grid',
  gridAutoFlow: 'column',
  gridAutoColumns: 'minmax(0, 1fr)',
};

export {
  equalWidthColumns,
  getFocusRingShadow,
  useIconButtonStyle,
};
