import { Alert, Text, AlertIcon, AlertContent } from '@tonic-ui/react';

const App = () => (
  <Alert variant="surface" status="info">
    <AlertIcon />
    <AlertContent>
      <Text>This is a contextual alert.</Text>
    </AlertContent>
  </Alert>
);

export default App;
