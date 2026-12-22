import { Button, Flex, Grid, Space, Stack, Text, TextLabel, useTheme } from '@tonic-ui/react';
import { useState } from 'react';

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
  const borderColor = 'border.secondary';
  const borderStyle = 'solid';
  const borderWidths = ['thinnest', 'thinner', 'thin', 'thick', 'thicker', 'thickest', 'medium'];
  const [borderWidth, setBorderWidth] = useState(borderWidths[0]);
  const borderColorValue = theme.get('color.' + borderColor);

  return (
    <>
      <Flex alignItems="center" mb="5x">
        <TextLabel>borderWidth =</TextLabel>
        <Space width="2x" />
        <Stack direction="row" spacing="2x" flexWrap="wrap">
          {borderWidths.map((width) => (
            <Button
              key={width}
              onClick={() => setBorderWidth(width)}
              variant={width === borderWidth ? 'primary' : 'secondary'}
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
          borderWidth={borderWidth}
          borderColor={borderColor}
          borderStyle={borderStyle}
        >
          <Text>borderWidth={borderWidth}</Text>
          <Text>borderColor={borderColorValue}</Text>
          <Text>borderStyle={borderStyle}</Text>
        </Block>
        <Block
          borderTopWidth={borderWidth}
          borderTopColor={borderColor}
          borderTopStyle={borderStyle}
        >
          <Text>borderTopWidth={borderWidth}</Text>
          <Text>borderTopColor={borderColorValue}</Text>
          <Text>borderTopStyle={borderStyle}</Text>
        </Block>
        <Block
          borderRightWidth={borderWidth}
          borderRightColor={borderColor}
          borderRightStyle={borderStyle}
        >
          <Text>borderRightWidth={borderWidth}</Text>
          <Text>borderRightColor={borderColorValue}</Text>
          <Text>borderRightStyle={borderStyle}</Text>
        </Block>
        <Block
          borderBottomWidth={borderWidth}
          borderBottomColor={borderColor}
          borderBottomStyle={borderStyle}
        >
          <Text>borderBottomWidth={borderWidth}</Text>
          <Text>borderBottomColor={borderColorValue}</Text>
          <Text>borderBottomStyle={borderStyle}</Text>
        </Block>
        <Block
          borderLeftWidth={borderWidth}
          borderLeftColor={borderColor}
          borderLeftStyle={borderStyle}
        >
          <Text>borderLeftWidth={borderWidth}</Text>
          <Text>borderLeftColor={borderColorValue}</Text>
          <Text>borderLeftStyle={borderStyle}</Text>
        </Block>
      </Grid>
    </>
  );
};

export default App;
