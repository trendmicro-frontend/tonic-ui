import {
  Box,
  useColorMode,
  useColorStyle,
} from '@tonic-ui/react';

const SkeletonContent = (props) => {
  const [colorMode] = useColorMode();
  const [colorStyle] = useColorStyle({ colorMode });
  const styleProps = {
    light: {
      color: 'rgba(0, 0, 0, .92)',
      bg: 'white',
      borderWidth: '1q',
      borderStyle: 'solid',
      borderColor: '#e0e0e0',
      boxShadow: colorStyle?.shadow?.thick,
    },
    dark: {
      color: 'rgba(255, 255, 255, .92)',
      bg: '#212121',
      borderWidth: '1q',
      borderStyle: 'solid',
      borderColor: '#303030',
      boxShadow: colorStyle?.shadow?.thick,
    },
  }[colorMode];

  return (
    <Box p="4x" {...styleProps} {...props} />
  );
};

export default SkeletonContent;
