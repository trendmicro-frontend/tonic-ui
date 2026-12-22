import { Box, Button, ButtonGroup, Divider } from '@tonic-ui/react';

const App = () => (
  <Box sx={{ display: 'flex', flexDirection: 'column', gap: '3x', alignItems: 'flex-start' }}>
    <ButtonGroup equalWidth>
      <Button>One</Button>
      <Divider orientation="vertical" />
      <Button>Longer label</Button>
    </ButtonGroup>
    <ButtonGroup equalWidth sx={{ width: '100%' }}>
      <Button>One</Button>
      <Divider orientation="vertical" />
      <Button>Longer label</Button>
    </ButtonGroup>
  </Box>
);

export default App;
