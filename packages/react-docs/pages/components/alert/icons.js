import { Alert, Stack, AlertIcon, AlertDescription } from '@tonic-ui/react';
import { CheckCircleOIcon } from '@tonic-ui/react-icons';

const App = () => (
  <Stack direction="column" spacing="4x">
    <Alert variant="banner" status="success">
      <AlertIcon />
      <AlertDescription>This is a success alert.</AlertDescription>
    </Alert>
    <Alert variant="banner" status="success">
      <AlertIcon>
        <CheckCircleOIcon size="4x" />
      </AlertIcon>
      <AlertDescription>This is a success alert.</AlertDescription>
    </Alert>
    <Alert variant="banner" status="success">
      <AlertDescription>This is a success alert.</AlertDescription>
    </Alert>
    <Alert variant="surface" status="success">
      <AlertIcon />
      <AlertDescription>This is a success alert.</AlertDescription>
    </Alert>
    <Alert variant="surface" status="success">
      <AlertIcon>
        <CheckCircleOIcon size="4x" />
      </AlertIcon>
      <AlertDescription>This is a success alert.</AlertDescription>
    </Alert>
    <Alert variant="surface" status="success">
      <AlertDescription>This is a success alert.</AlertDescription>
    </Alert>
  </Stack>
);

export default App;
