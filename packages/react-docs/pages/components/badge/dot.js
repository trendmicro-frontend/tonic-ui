import { Badge, Stack } from '@tonic-ui/react';
import { AlertIcon } from '@tonic-ui/react-icons';

const App = () => (
  <Stack mt="2x" direction="row" spacing="8x" shouldWrapChildren>
    <AlertIcon />
    <Badge variant="dot">
      <AlertIcon />
    </Badge>
    <Badge variant="dot" width="3x" height="3x">
      <AlertIcon />
    </Badge>
  </Stack>
);

export default App;
