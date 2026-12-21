import { useIconButtonStyle } from '../shared/styles';
import { useTheme } from '../theme';

const getSolidSuccessStyle = () => {
  return {
    backgroundColor: 'success.overlay',
    color: 'success.onOverlay.text',
  };
};

const getSolidInfoStyle = () => {
  return {
    backgroundColor: 'info.overlay',
    color: 'info.onOverlay.text'
  };
};

const getSolidWarningStyle = () => {
  return {
    backgroundColor: 'minorWarning.overlay',
    color: 'minorWarning.onOverlay.text',
  };
};

const getSolidErrorStyle = () => {
  return {
    backgroundColor: 'error.overlay',
    color: 'error.onOverlay.text',
  };
};

const getOutlineSuccessStyle = () => {
  return {
    borderColor: 'success.icon',
    color: 'text.primary',
  };
};

const getOutlineInfoStyle = () => {
  return {
    borderColor: 'info.icon',
    color: 'text.primary',
  };
};

const getOutlineWarningStyle = () => {
  return {
    borderColor: 'minorWarning.icon',
    color: 'text.primary',
  };
};

const getOutlineErrorStyle = () => {
  return {
    borderColor: 'error.icon',
    color: 'text.primary',
  };
};

const getSolidSuccessIconStyle = () => {
  return {
    color: 'success.icon',
  };
};

const getSolidInfoIconStyle = () => {
  return {
    color: 'info.icon',
  };
};

const getSolidWarningIconStyle = () => {
  return {
    color: 'minorWarning.icon',
  };
};

const getSolidErrorIconStyle = () => {
  return {
    color: 'error.icon',
  };
};

const getOutlineSuccessIconStyle = () => {
  return {
    color: 'success.icon',
  };
};

const getOutlineInfoIconStyle = () => {
  return {
    color: 'info.icon',
  };
};

const getOutlineWarningIconStyle = () => {
  return {
    color: 'minorWarning.icon',
  };
};

const getOutlineErrorIconStyle = () => {
  return {
    color: 'error.icon',
  };
};

const getSolidStyle = ({
  severity
}) => {
  if (severity === 'success') {
    return getSolidSuccessStyle();
  }

  if (severity === 'info') {
    return getSolidInfoStyle();
  }

  if (severity === 'warning') {
    return getSolidWarningStyle();
  }

  if (severity === 'error') {
    return getSolidErrorStyle();
  }

  return {};
};

const getOutlineStyle = ({
  severity
}) => {
  if (severity === 'success') {
    return getOutlineSuccessStyle();
  }

  if (severity === 'info') {
    return getOutlineInfoStyle();
  }

  if (severity === 'warning') {
    return getOutlineWarningStyle();
  }

  if (severity === 'error') {
    return getOutlineErrorStyle();
  }

  return {};
};

const useAlertStyle = ({
  variant,
  severity,
}) => {
  const theme = useTheme();
  const px = '4x';
  const py = '10q';
  const baseStyle = {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    position: 'relative',
    px,
    py,
  };

  if (variant === 'solid') {
    const severityStyle = getSolidStyle({ severity });
    return {
      ...baseStyle,
      ...severityStyle,
    };
  }

  if (variant === 'outline') {
    const borderWidth = '1q';
    const $px = theme.token.space(px);
    const $py = theme.token.space(py);
    const $borderWidth = theme.token.borderWidth(borderWidth);
    const severityStyle = getOutlineStyle({ severity });
    return {
      ...baseStyle,
      borderColor: 'transparent',
      borderStyle: 'solid',
      borderWidth,
      borderRadius: 'sm',
      px: $px.sub($borderWidth).css(),
      py: $py.sub($borderWidth).css(),
      ...severityStyle,
    };
  }

  return {
    ...baseStyle,
  };
};

const getSolidIconStyle = ({
  severity
}) => {
  if (severity === 'success') {
    return getSolidSuccessIconStyle();
  }

  if (severity === 'info') {
    return getSolidInfoIconStyle();
  }

  if (severity === 'warning') {
    return getSolidWarningIconStyle();
  }

  if (severity === 'error') {
    return getSolidErrorIconStyle();
  }

  return {};
};

const getOutlineIconStyle = ({
  severity
}) => {
  if (severity === 'success') {
    return getOutlineSuccessIconStyle();
  }

  if (severity === 'info') {
    return getOutlineInfoIconStyle();
  }

  if (severity === 'warning') {
    return getOutlineWarningIconStyle();
  }

  if (severity === 'error') {
    return getOutlineErrorIconStyle();
  }

  return {};
};

const useAlertIconStyle = ({
  variant,
  severity,
}) => {
  const iconStyle = {
    display: 'inline-flex',
    mr: '2x',
    mt: '1h',
    backgroundColor: 'transparent',
  };

  if (variant === 'solid') {
    return {
      ...iconStyle,
      ...getSolidIconStyle({ severity }),
    };
  }

  if (variant === 'outline') {
    return {
      ...iconStyle,
      ...getOutlineIconStyle({ severity }),
    };
  }

  return {
    ...iconStyle,
  };
};

const useAlertMessageStyle = ({
  isClosable,
}) => {
  return {
    pr: isClosable ? '10x' : 0,
    width: '100%',
  };
};

/**
 * Returns a style object for the close button in an alert component.
 *
 * If `isClosable` is true, the button will be positioned absolutely in the top-right corner of the alert.
 *
 * You can also control the position of the close button declaratively by using the `AlertCloseButton` component within an `Alert` component:
 *
 * ```jsx
 * <Alert variant="solid" severity="success">
 *   <Text pr="10x">This is a success alert.</Text>
 *   <AlertCloseButton top={3} right={7} position="absolute" />
 * </Alert>
 * ```
 *
 * In this case, the `isClosable` prop is not needed and can be omitted.
 */
const useAlertCloseButtonStyle = ({
  isClosable,
  variant,
}) => {
  const { token, space } = useTheme();
  const color = 'text.secondary';
  const size = '8x';
  const focusVisibleOutlineColor = 'component.keyboardFocused.outerFocusRing';
  const hoverColor = 'text.accent';
  const iconButtonStyle = useIconButtonStyle({ color, size });

  const baseStyle = {
    ...iconButtonStyle,
    // Set the background color to transparent to prevent the parent opacity from being applied twice
    backgroundColor: 'transparent',
    _focusVisible: {
      outlineColor: focusVisibleOutlineColor,
      outlineOffset: '-1h',
      outlineStyle: 'solid',
      outlineWidth: '1h',
    },
    _hover: {
      // The alert close button has no hover background since it varies by `severity`
      color: hoverColor,
    },
  };

  if (isClosable) {
    const borderWidth = variant === 'outline' ? '1q' : undefined;
    const offset = key => {
      const $inset = token.space(key);
      if (borderWidth) {
        return $inset.sub(token.borderWidth(borderWidth)).css();
      }
      // Let the position prop resolve the original key if a length like 1q is also a spacing key.
      const value = $inset.css();
      return space[value] === undefined ? value : key;
    };

    return {
      ...baseStyle,
      position: 'absolute',
      top: offset('1x'),
      right: offset('2x'),
    };
  }

  return baseStyle;
};

export {
  useAlertStyle,
  useAlertIconStyle,
  useAlertMessageStyle,
  useAlertCloseButtonStyle,
};
