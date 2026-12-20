import { Button, Grid, Stack } from '@tonic-ui/react';
import { useState } from 'react';

const GridItem = (props) => (
  <Grid bg="teal.500" color="text.fixed.light.accent" borderStyle="solid" borderWidth="1q" borderColor="teal.600" p="3x" {...props} />
);

const App = () => {
  const [value, setValue] = useState('0');

  return (
    <>
      <Stack direction="row" spacing="2x" mb="4x">
        <Button variant="outline" onClick={() => setValue('0')}>0</Button>
        <Button variant="outline" onClick={() => setValue('10%')}>10%</Button>
        <Button variant="outline" onClick={() => setValue('1rem')}>1rem</Button>
        <Button variant="outline" onClick={() => setValue('20px')}>20px</Button>
      </Stack>
      <pre>
        {`<Grid columnGap="${value}">`}
      </pre>
      <Grid
        data-testid="grid-column-gap-example"
        columnGap={value}
        templateColumns="1fr 1fr"
        bg="white.300"
        p="4x"
        transition="all .3s ease-in"
      >
        <GridItem>One</GridItem>
        <GridItem>Two</GridItem>
        <GridItem>Three</GridItem>
        <GridItem>Four</GridItem>
        <GridItem>Five</GridItem>
      </Grid>
    </>
  );
};

export default App;
