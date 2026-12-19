import { useColorMode } from '@tonic-ui/react';

function UseColorModeExample() {
  const [colorMode, setColorMode] = useColorMode();

  // colorMode is 'dark' | 'light', can be used as index key
  const focusColor = {
    dark: 'blue.600',
    light: 'blue.600',
  }[colorMode];

  // setColorMode with value
  setColorMode('dark');
  setColorMode('light');

  // setColorMode with function - NO manual type annotations
  setColorMode((prevMode) => (prevMode === 'dark' ? 'light' : 'dark'));

  return null;
}
