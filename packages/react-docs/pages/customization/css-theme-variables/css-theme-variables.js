import { Box, Flex, Text, useColorMode, useTheme } from '@tonic-ui/react';

const isColorCode = value => String(value).startsWith('#') || String(value).startsWith('rgb(') || String(value).startsWith('rgba(');

const App = () => {
  const theme = useTheme();
  const [colorMode] = useColorMode();
  const borderColor = {
    dark: 'gray:60',
    light: 'gray:30',
  }[colorMode];
  const tokenColor = {
    dark: 'red:50',
    light: 'red:60',
  }[colorMode];

  return (
    <Box fontFamily="mono">
      {':root {'}
      <Box ml="4x">
        {Object.entries(theme?.cssVariables).map(([name, value]) => {
          return (
            <Flex key={name} columnGap="2x">
              <Text color={tokenColor}>{name}:</Text>
              <Flex alignItems="center" columnGap="1x">
                {isColorCode(value) && (
                  <Box backgroundColor={value} borderStyle="solid" borderWidth="1q" borderColor={borderColor} width="3x" height="3x" />
                )}
                <Text>{value};</Text>
              </Flex>
            </Flex>
          );
        })}
      </Box>
      {'}'}
    </Box>
  );
};

export default App;
