import {
  Box,
  useColorStyle,
} from '@tonic-ui/react';

const SkeletonContent = (props) => {
  const [colorStyle] = useColorStyle();

  return (
    <Box
      p="4x"
      color="text.primary"
      bg="background.highest"
      borderWidth="1q"
      borderStyle="solid"
      borderColor="border.subtle"
      boxShadow={colorStyle?.shadow?.thick}
      {...props}
    />
  );
};

export default SkeletonContent;
