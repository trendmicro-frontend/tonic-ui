import { NumberBadge, Stack } from '@tonic-ui/react';
import { AlertIcon } from '@tonic-ui/react-icons';

const App = () => (
  <Stack mt="2x" direction="row" spacing="8x" alignItems="center" shouldWrapChildren>
    <NumberBadge>
      <AlertIcon />
    </NumberBadge>
    <NumberBadge label={0}>
      <AlertIcon />
    </NumberBadge>
    <NumberBadge label={5} placement="bottom-right">
      <AlertIcon />
    </NumberBadge>
    <NumberBadge label="99+" />
  </Stack>
);

export default App;
