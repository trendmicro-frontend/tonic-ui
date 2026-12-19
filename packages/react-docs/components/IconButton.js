import {
  ButtonBase,
  useColorMode,
} from '@tonic-ui/react';
import { forwardRef } from 'react';

const IconButton = forwardRef((props, ref) => {
  const [colorMode] = useColorMode();
  const color = {
    dark: 'rgba(255, 255, 255, .60)',
    light: 'rgba(0, 0, 0, .65)',
  }[colorMode];
  const hoverColor = {
    dark: 'rgba(255, 255, 255, .92)',
    light: 'rgba(0, 0, 0, .92)',
  }[colorMode];
  const focusVisibleOutlineColor = {
    dark: '#1e5ede',
    light: '#1e5ede',
  }[colorMode];

  return (
    <ButtonBase
      ref={ref}
      borderStyle="solid"
      borderWidth="1q"
      borderColor="transparent"
      color={color}
      height="8x"
      width="8x"
      _hover={{
        color: hoverColor,
      }}
      _focusVisible={{
        outlineColor: focusVisibleOutlineColor,
        outlineOffset: '-1h',
        outlineStyle: 'solid',
        outlineWidth: '1h',
      }}
      {...props}
    />
  );
});

IconButton.displayName = 'IconButton';

export default IconButton;
