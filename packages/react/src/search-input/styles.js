import { createTransitionStyle } from '@tonic-ui/utils';
import { useTheme } from '../theme';
import {
  VARIANT_OUTLINE,
  VARIANT_FILLED,
  VARIANT_FLUSH,
  VARIANT_UNSTYLED,
} from '../input/constants';

const useSearchInputAdornmentStyle = () => {
  return {
    flex: 'none',
  };
};

const useSearchInputClearButtonStyle = ({ variant, size }) => {
  const color = 'text.secondary';
  const activeColor = color;
  const borderColor = 'transparent';
  const borderStyle = 'solid';
  const borderWidth = '1q';
  const borderRadius = 'sm';
  const hoverColor = 'text.accent';
  const hoverBackgroundColor = 'foreground.subtle.hovered';
  const focusVisibleOutlineColor = 'component.keyboardFocused.outerFocusRing';

  const sizeStyle = (() => {
    const width = {
      sm: '6x',
      md: '8x', // default width
      lg: '8x',
    }[size] ?? '8x';
    const height = {
      sm: '6x',
      md: '8x', // default height
      lg: '8x',
    }[size] ?? '8x';

    const _style = {
      width,
      height,
    };

    if (variant === VARIANT_OUTLINE || variant === VARIANT_FILLED) {
      _style.ml = (size === 'sm') ? '1x' : undefined;
      _style.mr = (size === 'sm') ? '3q' : '-1q'; // right border
      _style.my = (size === 'sm' || size === 'md') ? '-1q' : undefined; // top and bottom borders
    } else if (variant === VARIANT_FLUSH) {
      _style.mx = (size === 'sm') ? '1x' : undefined;
      _style.mb = (size === 'sm' || size === 'md') ? '-1q' : undefined; // bottom border
    } else if (variant === VARIANT_UNSTYLED) {
      _style.mx = (size === 'sm') ? '1x' : undefined;
    }

    return _style;
  })();

  const baseStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderColor,
    borderStyle,
    borderWidth,
    borderRadius,
    color,
    ...sizeStyle,
    transition: createTransitionStyle('border-color', { duration: 200 }),
    _focusVisible: {
      outlineColor: focusVisibleOutlineColor,
      outlineOffset: '-1h',
      outlineStyle: 'solid',
      outlineWidth: 2,
    },
    _hover: {
      color: hoverColor,
      backgroundColor: hoverBackgroundColor,
    },
    _active: {
      color: activeColor,
    },
  };

  return {
    ...baseStyle,
  };
};

const useSearchInputLoadingIconStyle = ({ variant }) => {
  const hasBorder = variant === VARIANT_OUTLINE || variant === VARIANT_FILLED;
  const { token } = useTheme();
  const borderedPr = hasBorder ? token.space('2x').sub(token.borderWidth('1q')).css() : undefined;
  const pl = '2x';
  const pr = hasBorder ? borderedPr : '2x';

  return {
    display: 'flex',
    alignItems: 'center',
    pl,
    pr,
  };
};

const useSearchInputSearchIconStyle = ({ variant }) => {
  const hasBorder = variant === VARIANT_OUTLINE || variant === VARIANT_FILLED;
  const { token } = useTheme();
  const borderedPl = hasBorder ? token.space('3x').sub(token.borderWidth('1q')).css() : undefined;
  const pl = hasBorder ? borderedPl : '3x';
  const pr = '2x';

  return {
    display: 'flex',
    alignItems: 'center',
    pl,
    pr,
  };
};

export {
  useSearchInputAdornmentStyle,
  useSearchInputClearButtonStyle,
  useSearchInputLoadingIconStyle,
  useSearchInputSearchIconStyle,
};
