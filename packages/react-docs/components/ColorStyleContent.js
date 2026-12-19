import {
  Box,
  useColorMode,
} from '@tonic-ui/react';

const ColorStyleContent = (props) => {
  const [colorMode] = useColorMode();
  const baseProps = {
    dark: {
      backgroundColor: '#151515',
      borderStyle: 'solid',
      borderWidth: '1q',
      borderColor: '#424242',
    },
    light: {
      backgroundColor: 'rgba(255, 255, 255, 1.0)',
      borderStyle: 'solid',
      borderWidth: '1q',
      borderColor: '#e0e0e0',
    },
  }[colorMode];

  return (
    <Box
      px="10x"
      py="8x"
      {...baseProps}
      {...props}
    />
  );
};

export default ColorStyleContent;
