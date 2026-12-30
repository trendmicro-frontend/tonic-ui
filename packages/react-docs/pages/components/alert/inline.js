import { Alert, AlertDescription, AlertIcon } from '@tonic-ui/react';
const App = () => (
  <Alert variant="subtle" status="info">
    <AlertIcon />
    <AlertDescription>Changes can take a few minutes.</AlertDescription>
  </Alert>
);
export default App;
