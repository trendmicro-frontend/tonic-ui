import { Alert, AlertCloseButton, AlertContent, AlertDescription, AlertIcon, AlertTitle, Button, Stack } from '@tonic-ui/react';
import { useState } from 'react';

const App = () => {
  const [state, setState] = useState('initial');
  return (
    <Stack direction="column" spacing="4x">
      <Alert status="info">
        <AlertIcon />
        <AlertDescription>Information for the current task.</AlertDescription>
      </Alert>
      {state !== 'closed' ? (
        <Alert status="warning" onClose={() => setState('closed')}>
          <AlertIcon />
          <AlertContent>
            <AlertTitle>Review your changes</AlertTitle>
            <AlertDescription>Save the changes before leaving this page.</AlertDescription>
          </AlertContent>
          <AlertCloseButton autoFocus={state === 'reopened'} />
        </Alert>
      ) : (
        <Button autoFocus onClick={() => setState('reopened')}>Show message</Button>
      )}
    </Stack>
  );
};

export default App;
