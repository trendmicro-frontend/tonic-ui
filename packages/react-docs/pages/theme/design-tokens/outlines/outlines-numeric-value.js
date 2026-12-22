import { useState } from 'react';
import { Button, Flex, Space, Stack, Text, TextLabel, useTheme } from '@tonic-ui/react';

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
  const outlineColor = 'border.secondary';
  const outlineKeys = [1, 1.5, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const [outlineKey, setOutlineKey] = useState(outlineKeys[0]);
  const outlineValue = theme.outline[outlineKey];
  const outlineColorValue = theme.get('color.' + outlineColor);

  return (
    <>
      <Flex alignItems="center" mb="5x">
        <TextLabel>outline =</TextLabel>
        <Space width="2x" />
        <Stack direction="row" spacing="2x" flexWrap="wrap">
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
