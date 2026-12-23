import { useIconButtonStyle } from '../shared/styles';
import { useTheme } from '../theme';

const statusColors = {
  success: 'success.icon',
  info: 'info.icon',
  warning: 'minorWarning.icon',
  error: 'error.icon',
};
const multiline = ':has(> [data-tonic="ToastContent"])';

const useToastStyle = ({ status }) => {
  const { token } = useTheme();
  const color = statusColors[status];
  const borderWidth = 4;
  return {
    display: 'flex',
    alignItems: 'center',
    boxSizing: 'border-box',
    minWidth: 0,
    maxWidth: '100%',
    position: 'relative',
    overflowWrap: 'anywhere',
    gap: '2x',
    width: 'fit-content',
    px: '4x',
    py: '3x',
    borderRadius: 'md',
    backgroundColor: 'background.highest',
    color: 'text.primary',
    ...(color
      ? {
          borderInlineStartColor: color,
          borderInlineStartStyle: 'solid',
          borderInlineStartWidth: borderWidth,
          paddingInlineStart: token.space('4x').sub(token.borderWidth(borderWidth)).css(),
        }
      : {}),
    [`*:where(&${multiline})`]: {
      alignItems: 'flex-start',
      width: 480,
      py: '4x',
    },
  };
};

const useToastIconStyle = ({ status }) => ({
  color: statusColors[status],
  display: 'inline-flex',
  alignItems: 'center',
  flexShrink: 0,
  [`*:where([data-tonic="Toast"]${multiline} > &)`]: { height: '1lh' },
});

const useToastContentStyle = () => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '1x',
  flex: '1 1 auto',
  minWidth: 0,
});

const useToastTitleStyle = () => ({
  fontWeight: 'semibold',
  color: 'text.primary',
  minWidth: 0,
});

const useToastDescriptionStyle = () => ({
  flex: '1 1 auto',
  minWidth: 0,
});

const useToastCloseButtonStyle = () => {
  const { token } = useTheme();
  const size = '6x';
  return {
    ...useIconButtonStyle({ color: 'text.tertiary', size }),
    flexShrink: 0,
    marginInlineStart: 'auto',
    [`*:where([data-tonic="Toast"]${multiline} > &)`]: {
      marginBlock: `calc((1lh - ${token.size(size).css()}) / 2)`,
    },
    backgroundColor: 'transparent',
    _focusVisible: {
      outlineColor: 'component.keyboardFocused.outerFocusRing',
      outlineOffset: '-1h',
      outlineStyle: 'solid',
      outlineWidth: 2,
    },
    _hover: { color: 'text.primary' },
  };
};

export {
  useToastStyle,
  useToastIconStyle,
  useToastContentStyle,
  useToastTitleStyle,
  useToastDescriptionStyle,
  useToastCloseButtonStyle,
};
