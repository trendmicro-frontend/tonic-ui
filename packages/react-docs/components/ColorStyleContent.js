import {
  Box,
  useColorMode,
} from '@tonic-ui/react';

const ColorStyleContent = (props) => {
  const [colorMode] = useColorMode();
  const baseProps = {
    dark: {
      backgroundColor: 'gray:100',
      borderStyle: 'solid',
      borderWidth: '1q',
      borderColor: 'gray:70',
    },
    light: {
      backgroundColor: 'white:emphasis',
      borderStyle: 'solid',
      borderWidth: '1q',
      borderColor: 'gray:20',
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
