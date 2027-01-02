import { DotBadge, Stack } from '@tonic-ui/react';
import { AlertIcon } from '@tonic-ui/react-icons';

const App = () => (
  <Stack mt="2x" direction="row" spacing="8x" alignItems="center" shouldWrapChildren>
    <DotBadge placement="bottom-right">
      <AlertIcon />
    </DotBadge>
    <DotBadge sx={{ display: 'none' }}>
      <AlertIcon />
    </DotBadge>
    <DotBadge />
  </Stack>
);

export default App;
