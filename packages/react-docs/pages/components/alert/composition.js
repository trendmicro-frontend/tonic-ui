import { Alert, AlertCloseButton, AlertContent, AlertDescription, AlertIcon, AlertTitle, Button, Stack } from '@tonic-ui/react';
import { useState } from 'react';

const App = () => {
  const [visible, setVisible] = useState(true);
  return (
    <Stack direction="column" spacing="4x">
      <Alert status="info">
        <AlertIcon />
        <AlertDescription>Information for the current task.</AlertDescription>
      </Alert>
      {visible ? (
        <Alert status="warning" onClose={() => setVisible(false)}>
          <AlertIcon />
          <AlertContent>
            <AlertTitle>Review your changes</AlertTitle>
            <AlertDescription>Save the changes before leaving this page.</AlertDescription>
          </AlertContent>
          <AlertCloseButton />
        </Alert>
      ) : (
        <Button onClick={() => setVisible(true)}>Show message</Button>
      )}
    </Stack>
  );
};

export default App;
