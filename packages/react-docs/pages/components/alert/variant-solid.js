import { Alert, Text, AlertIcon, AlertContent } from '@tonic-ui/react';

const App = () => (
  <Alert variant="banner" status="info">
    <AlertIcon />
    <AlertContent>
      <Text>This is an important message.</Text>
    </AlertContent>
  </Alert>
);

export default App;
