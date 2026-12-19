import { useState } from 'react';
import { Button, Flex, Grid, Space, Stack, Text, TextLabel, useColorMode, useTheme } from '@tonic-ui/react';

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
  const borderColor = {
    dark: 'gray:60',
    light: 'gray:30',
  }[colorMode];
  const borderKeys = [1, 2, 3, 4, 5];
  const [borderKey, setBorderKey] = useState(borderKeys[0]);
  const borderValue = theme.get('borders.' + borderKey);
  const borderColorValue = theme.get('colors.' + borderColor) || borderColor;

  return (
    <>
      <Flex alignItems="center" mb="5x">
        <TextLabel>border =</TextLabel>
        <Space width="2x" />
        <Stack direction="row" spacing="2x">
          {borderKeys.map((width) => (
            <Button
              key={width}
              onClick={() => setBorderKey(width)}
              variant={width === borderKey ? 'primary' : 'secondary'}
            >
              <Text fontFamily="mono">{width}</Text>
            </Button>
          ))}
        </Stack>
      </Flex>
      <Grid
        templateColumns="repeat(auto-fill, minmax(240px, 1fr))"
        columnGap="6x"
        rowGap="6x"
      >
        <Block
          border={borderKey}
          borderColor={borderColor}
        >
          <Text>border={JSON.stringify(borderValue)}</Text>
          <Text>borderColor={borderColorValue}</Text>
        </Block>
        <Block
          borderTop={borderKey}
          borderTopColor={borderColor}
        >
          <Text>borderTop={JSON.stringify(borderValue)}</Text>
          <Text>borderTopColor={borderColorValue}</Text>
        </Block>
        <Block
          borderRight={borderKey}
          borderRightColor={borderColor}
        >
          <Text>borderRight={JSON.stringify(borderValue)}</Text>
          <Text>borderRightColor={borderColorValue}</Text>
        </Block>
        <Block
          borderBottom={borderKey}
          borderBottomColor={borderColor}
        >
          <Text>borderBottom={JSON.stringify(borderValue)}</Text>
          <Text>borderBottomColor={borderColorValue}</Text>
        </Block>
        <Block
          borderLeft={borderKey}
          borderLeftColor={borderColor}
        >
          <Text>borderLeft={JSON.stringify(borderValue)}</Text>
          <Text>borderLeftColor={borderColorValue}</Text>
        </Block>
      </Grid>
    </>
  );
};

export default App;
