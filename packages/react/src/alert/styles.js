import { useIconButtonStyle } from '../shared/styles';
import { useTheme } from '../theme';

const statusFamily = status => status === 'warning' ? 'minorWarning' : status;

const useAlertStyle = ({ variant, status }) => {
  const { token } = useTheme();
  const banner = variant === 'banner';
  const subtle = variant === 'subtle';
  const family = statusFamily(status);
  const px = '4x';
  const py = '3x';
  const borderWidth = banner ? '2q' : '1q';
  const $borderWidth = token.size(borderWidth);

  return {
    display: 'flex',
    alignItems: 'flex-start',
    boxSizing: 'border-box',
    maxWidth: '100%',
    minWidth: 0,
    position: 'relative',
    overflowWrap: 'anywhere',
    gap: '2x',
    color: 'text.primary',
    px: banner ? px : token.space(px).sub($borderWidth).css(),
    py: token.space(py).sub($borderWidth).css(),
    backgroundColor: subtle ? 'transparent' : `${family}.overlay`,
    borderColor: subtle ? 'border.subtle' : `${family}.border`,
    borderWidth,
    borderStyle: banner ? 'solid none' : 'solid',
    borderRadius: banner ? 0 : 'sm',
    lineHeight: 'md',
  };
};

const useAlertIconStyle = ({ status, variant }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  height: '1lh',
  flexShrink: 0,
  color: variant === 'subtle' || !status ? 'neutral.icon' : `${statusFamily(status)}.icon`,
});

const useAlertContentStyle = () => ({
  display: 'flex',
  flexDirection: 'column',
  flex: '1 1 auto',
  minWidth: 0,
});

const useAlertTitleStyle = () => ({
  fontWeight: 'semibold',
  color: 'text.primary',
  minWidth: 0,
});

const useAlertDescriptionStyle = () => ({
  flex: '1 1 auto',
  minWidth: 0,
});

const useAlertCloseButtonStyle = () => {
  const { token } = useTheme();
  const size = '6x';
  return {
    ...useIconButtonStyle({ color: 'text.secondary', size }),
    flexShrink: 0,
    marginInlineStart: 'auto',
    marginBlock: `calc((1lh - ${token.size(size).css()}) / 2)`,
    lineHeight: 'inherit',
    backgroundColor: 'transparent',
    _focusVisible: {
      outlineColor: 'component.keyboardFocused.outerFocusRing',
      outlineOffset: '-1h',
      outlineStyle: 'solid',
      outlineWidth: '1h',
    },
    _hover: { color: 'text.accent' },
  };
};

export {
  useAlertStyle,
  useAlertIconStyle,
  useAlertContentStyle,
  useAlertTitleStyle,
  useAlertDescriptionStyle,
  useAlertCloseButtonStyle,
};
