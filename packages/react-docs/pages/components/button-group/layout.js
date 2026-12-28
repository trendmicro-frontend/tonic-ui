import { Button, ButtonGroup, Stack, Text } from '@tonic-ui/react';

const App = () => (
  <Stack spacing="4x">
    {['joined', 'compact', 'separate'].map(layout => (
      <Stack key={layout} spacing="2x" sx={{ alignItems: 'flex-start' }}>
        <Text>{layout}</Text>
        <ButtonGroup equalWidth layout={layout} role="group" aria-label={layout}>
          <Button>One</Button>
          <Button>Two</Button>
          <Button>Three</Button>
        </ButtonGroup>
      </Stack>
    ))}
  </Stack>
);

export default App;
