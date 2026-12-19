import {
  useColorMode,
} from '@tonic-ui/react';

const getSolidEditableTagStyle = ({
  colorMode,
}) => {
  // Hover
  const hoverBackgroundColor = {
    dark: '#5e5e5e',
    light: '#f2f2f2',
  }[colorMode];
  // Invalid
  const invalidBackgroundColor = {
    dark: '#e52630',
    light: '#fcc3c4',
  }[colorMode];
  const hoverInvalidBackgroundColor = {
    dark: '#f24c4f',
    light: '#fee1e2',
  }[colorMode];
  const invalidColor = {
    dark: 'rgba(255, 255, 255, 1.0)',
    light: '#6e0002',
  }[colorMode];

  return {
    _hover: {
      '&:not([disabled])': {
        backgroundColor: hoverBackgroundColor,
      },
    },
    _invalid: {
      backgroundColor: invalidBackgroundColor,
      color: invalidColor,
      '&:not([disabled]):hover': {
        backgroundColor: hoverInvalidBackgroundColor,
        color: invalidColor,
      },
    },
  };
};

const getOutlineEditableTagStyle = ({
  colorMode,
}) => {
  // Focus
  const focusColor = {
    dark: '#1e5ede',
    light: '#1e5ede',
  }[colorMode];
  // Hover
  const hoverBorderColor = {
    dark: '#c9c9c9',
    light: '#8a8a8a',
  }[colorMode];
  const hoverColor = {
    dark: '#c9c9c9',
    light: '#8a8a8a',
  }[colorMode];
  // Invalid
  const invalidBackgroundColor = {
    dark: '#e52630',
    light: '#fcc3c4',
  }[colorMode];
  const hoverInvalidBackgroundColor = {
    dark: '#f24c4f',
    light: '#fee1e2',
  }[colorMode];
  const invalidColor = {
    dark: 'rgba(255, 255, 255, 1.0)',
    light: '#6e0002',
  }[colorMode];

  return {
    _hover: {
      '&:not([disabled])': {
        borderColor: hoverBorderColor,
        color: hoverColor,
      },
    },
    _focus: {
      '&:hover:not([disabled])': {
        borderColor: focusColor,
        color: hoverColor,
      },
    },
    _invalid: {
      borderColor: invalidBackgroundColor,
      backgroundColor: invalidBackgroundColor,
      color: invalidColor,
      '&:not([disabled]):hover': {
        borderColor: hoverInvalidBackgroundColor,
        backgroundColor: hoverInvalidBackgroundColor,
        color: invalidColor,
      },
      '&:not([disabled]):focus:hover': {
        color: invalidColor,
      },
    },
  };
};

const useEditableTagStyle = ({
  size,
  variant,
}) => {
  const [colorMode] = useColorMode();
  const baseStyle = {
    alignItems: 'center',
    borderColor: 'transparent',
    borderStyle: 'solid',
    borderWidth: '1q',
    borderRadius: 'sm',
    cursor: 'cursor',
    display: 'inline-flex',
    outline: 'none',
    pl: '2x',
    pr: '2x',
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
      py: '1h',
    },
    lg: {
      fontSize: 'md',
      lineHeight: 'md',
      minHeight: '8x',
      py: '1x',
    },
  }[size];
  const variantStyle = {
    'solid': getSolidEditableTagStyle({
      colorMode,
    }),
    'outline': getOutlineEditableTagStyle({
      colorMode,
    }),
  }[variant];

  return {
    ...baseStyle,
    ...sizeStyle,
    ...variantStyle,
  };
};

export {
  useEditableTagStyle,
};
