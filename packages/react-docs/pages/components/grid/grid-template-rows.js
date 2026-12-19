import { Button, Grid, Stack } from '@tonic-ui/react';
import { useState } from 'react';

const GridItem = (props) => (
  <Grid bg="#00a584" borderStyle="solid" borderWidth="1q" borderColor="#00866c" p="3x" {...props} />
);

const App = () => {
  const [value, setValue] = useState('auto');

  return (
    <>
      <Stack direction="row" spacing="2x" mb="4x">
        <Button variant="outline" onClick={() => setValue('auto')}>auto</Button>
        <Button variant="outline" onClick={() => setValue('3rem 4rem 3rem')}>3rem 4rem 3rem</Button>
        <Button variant="outline" onClick={() => setValue('1fr 2fr 1fr')}>1fr 2fr 1fr</Button>
        <Button variant="outline" onClick={() => setValue('3rem auto minmax(3rem, 4rem)')}>3rem auto minmax(3rem, 4rem)</Button>
      </Stack>
      <pre>
        {`<Grid templateRows="${value}">`}
      </pre>
      <Grid
        templateRows={value}
        templateColumns="1fr 1fr"
        gap="2x"
        bg="#f2f2f2"
        p="4x"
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
