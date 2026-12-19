import {
  Text,
  useColorStyle,
} from '@tonic-ui/react';

const PreformattedText = (props) => {
  const [colorStyle] = useColorStyle();

  return (
    <Text
      backgroundColor={colorStyle.background.secondary}
      borderStyle="solid"
      borderWidth="1q"
      borderColor={colorStyle.divider}
      fontFamily="mono"
      py="3x"
      px="3x"
      whiteSpace="pre"
      {...props}
    />
  );
};

export default PreformattedText;
