import { Box, Button, ButtonGroup } from '@tonic-ui/react';

const App = () => (
  <Box sx={{ display: 'flex', flexDirection: 'column', gap: '3x', alignItems: 'flex-start' }}>
    <ButtonGroup equalWidth>
      <Button>One</Button>
      <Button>Longer label</Button>
    </ButtonGroup>
    <ButtonGroup equalWidth sx={{ width: '100%' }}>
      <Button>One</Button>
      <Button>Longer label</Button>
    </ButtonGroup>
  </Box>
);

export default App;
