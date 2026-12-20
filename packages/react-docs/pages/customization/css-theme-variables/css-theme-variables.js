import { Box, Flex, Text, useTheme } from '@tonic-ui/react';

const isColorCode = value => String(value).startsWith('#') || String(value).startsWith('rgb(') || String(value).startsWith('rgba(');

const App = () => {
  const theme = useTheme();

  return (
    <Box fontFamily="mono">
      {':root {'}
      <Box ml="4x">
        {Object.entries(theme?.cssVariables).map(([name, value]) => {
          return (
            <Flex key={name} columnGap="2x">
              <Text color="error.text">{name}:</Text>
              <Flex alignItems="center" columnGap="1x">
                {isColorCode(value) && (
                  <Box backgroundColor={value} borderStyle="solid" borderWidth="1q" borderColor="border.secondary" width="3x" height="3x" />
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
