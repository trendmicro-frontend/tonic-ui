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
  const outlineStyle = 'solid';
  const outlineWidths = ['thinnest', 'thinner', 'thin', 'thick', 'thicker', 'thickest', 'medium'];
  const [outlineWidth, setOutlineWidth] = useState(outlineWidths[0]);
  const outlineColorValue = theme.get('color.' + outlineColor);

  return (
    <>
      <Flex alignItems="center" mb="5x">
        <TextLabel>outlineWidth =</TextLabel>
        <Space width="2x" />
        <Stack direction="row" spacing="2x" flexWrap="wrap">
          {outlineWidths.map((width) => (
            <Button
              key={width}
              onClick={() => setOutlineWidth(width)}
              variant={width === outlineWidth ? 'primary' : 'secondary'}
            >
              <Text fontFamily="mono">{width}</Text>
            </Button>
          ))}
        </Stack>
      </Flex>
      <Flex>
        <Block
          outlineWidth={outlineWidth}
          outlineColor={outlineColor}
          outlineStyle={outlineStyle}
        >
          <Text>outlineWidth="{outlineWidth}"</Text>
          <Text>outlineColor="{outlineColorValue}"</Text>
          <Text>outlineStyle="{outlineStyle}"</Text>
        </Block>
      </Flex>
    </>
  );
};

export default App;
