import { Alert, Stack, Text, AlertIcon, AlertContent } from '@tonic-ui/react';

const App = () => (
  <Stack direction="column" spacing="4x">
    <Alert variant="banner" status="success">
      <AlertIcon />
      <AlertContent>
        <Text>This is a success alert.</Text>
      </AlertContent>
    </Alert>
    <Alert variant="banner" status="info">
      <AlertIcon />
      <AlertContent>
        <Text>This is an info alert.</Text>
      </AlertContent>
    </Alert>
    <Alert variant="banner" status="warning">
      <AlertIcon />
      <AlertContent>
        <Text>This is a warning alert.</Text>
      </AlertContent>
    </Alert>
    <Alert variant="banner" status="error">
      <AlertIcon />
      <AlertContent>
        <Text>This is an error alert.</Text>
      </AlertContent>
    </Alert>
    <Alert variant="surface" status="success">
      <AlertIcon />
      <AlertContent>
        <Text>This is a success alert.</Text>
      </AlertContent>
    </Alert>
    <Alert variant="surface" status="info">
      <AlertIcon />
      <AlertContent>
        <Text>This is an info alert.</Text>
      </AlertContent>
    </Alert>
    <Alert variant="surface" status="warning">
      <AlertIcon />
      <AlertContent>
        <Text>This is a warning alert.</Text>
      </AlertContent>
    </Alert>
    <Alert variant="surface" status="error">
      <AlertIcon />
      <AlertContent>
        <Text>This is an error alert.</Text>
      </AlertContent>
    </Alert>
  </Stack>
);

export default App;
