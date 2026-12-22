import { Alert, Stack, Text, AlertIcon, AlertContent } from '@tonic-ui/react';

const App = () => (
  <Stack direction="column" spacing="4x">
    <Alert variant="banner" status="neutral" backgroundColor="promotion.overlay">
      <AlertIcon />
      <AlertContent>
        <Text>This is a promotion message</Text>
      </AlertContent>
    </Alert>
    <Alert variant="surface" status="neutral" borderColor="promotion.icon">
      <AlertIcon />
      <AlertContent>
        <Text>This is a promotion message</Text>
      </AlertContent>
    </Alert>
  </Stack>
);

export default App;
