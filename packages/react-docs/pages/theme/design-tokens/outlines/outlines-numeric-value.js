import { useState } from 'react';
import { Button, Flex, Space, Stack, Text, TextLabel, useColorMode, useTheme } from '@tonic-ui/react';

const Block = (props) => {
  return (
    <Flex
      px="4x"
      py="3x"
      alignItems="flex-start"
      justifyContent="center"
      flexDirection="column"
      backgroundColor="background.high"
      {...props}
    />
  );
};

const App = () => {
  const theme = useTheme();
  const [colorMode] = useColorMode();
  const outlineColor = {
    dark: '#5e5e5e',
    light: '#c9c9c9',
  }[colorMode];
  const outlineKeys = [1, 2, 3, 4, 5];
  const [outlineKey, setOutlineKey] = useState(outlineKeys[0]);
  const outlineValue = theme.get('outline.' + outlineKey);
  const outlineColorValue = theme.get('color.' + outlineColor) || outlineColor;

  return (
    <>
      <Flex alignItems="center" mb="5x">
        <TextLabel>outline =</TextLabel>
        <Space width="2x" />
        <Stack direction="row" spacing="2x">
          {outlineKeys.map((width) => (
            <Button
              key={width}
              onClick={() => setOutlineKey(width)}
              variant={width === outlineKey ? 'primary' : 'secondary'}
            >
              <Text fontFamily="mono">{width}</Text>
            </Button>
          ))}
        </Stack>
      </Flex>
      <Flex>
        <Block
          outline={outlineKey}
          outlineColor={outlineColor}
        >
          <Text>outline={JSON.stringify(outlineValue)}</Text>
          <Text>outlineColor="{outlineColorValue}"</Text>
        </Block>
      </Flex>
    </>
  );
};

export default App;
