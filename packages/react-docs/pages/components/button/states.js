import {
  Button,
  Flex,
  Grid,
  TextLabel,
} from '@tonic-ui/react';

const App = () => (
  <Flex>
    <Grid
      templateColumns="1fr 1fr"
      columnGap="2x"
      rowGap="4x"
    >
      <TextLabel textAlign="center">Normal</TextLabel>
      <TextLabel textAlign="center">Disabled</TextLabel>
      <Button variant="emphasis">Emphasis</Button>
      <Button variant="emphasis" disabled>Emphasis</Button>
      <Button variant="solid">Solid</Button>
      <Button variant="solid" disabled>Solid</Button>
      <Button variant="neutral">Neutral</Button>
      <Button variant="neutral" disabled>Neutral</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="outline" disabled>Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="ghost" disabled>Ghost</Button>
    </Grid>
  </Flex>
);

export default App;
