import { Box } from '@tonic-ui/react';

const ColorStyleContent = (props) => {
  return (
    <Box
      px="10x"
      py="8x"
      backgroundColor="background.high"
      borderStyle="solid"
      borderWidth="1q"
      borderColor="border.tertiary"
      {...props}
    />
  );
};

export default ColorStyleContent;
