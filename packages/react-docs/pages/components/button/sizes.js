import {
  Button,
  Stack,
} from '@tonic-ui/react';

const App = () => (
  <Stack direction="column" spacing="4x">
    <Stack direction="row" spacing="2x" alignItems="center">
      <Button variant="solid" size="sm">Small</Button>
      <Button variant="solid" size="md">Medium</Button>
      <Button variant="solid" size="lg">Large</Button>
    </Stack>
    <Stack direction="row" spacing="2x" alignItems="center">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </Stack>
    <Stack direction="row" spacing="2x" alignItems="center">
      <Button variant="outline" size="sm">Small</Button>
      <Button variant="outline" size="md">Medium</Button>
      <Button variant="outline" size="lg">Large</Button>
    </Stack>
    <Stack direction="row" spacing="2x" alignItems="center">
      <Button variant="ghost" size="sm">Small</Button>
      <Button variant="ghost" size="md">Medium</Button>
      <Button variant="ghost" size="lg">Large</Button>
    </Stack>
  </Stack>
);

export default App;
