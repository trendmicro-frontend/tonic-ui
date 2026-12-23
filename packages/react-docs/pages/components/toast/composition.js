import { Toast, ToastCloseButton, ToastContent, ToastDescription, ToastIcon, ToastTitle, Button, Stack } from '@tonic-ui/react';
import { useState } from 'react';

const App = () => {
  const [state, setState] = useState('initial');
  return (
    <Stack direction="column" spacing="4x">
      <Toast status="info">
        <ToastIcon />
        <ToastDescription>Information for the current task.</ToastDescription>
      </Toast>
      {state !== 'closed' ? (
        <Toast status="warning" onClose={() => setState('closed')}>
          <ToastIcon />
          <ToastContent>
            <ToastTitle>Review your changes</ToastTitle>
            <ToastDescription>Save the changes before leaving this page.</ToastDescription>
          </ToastContent>
          <ToastCloseButton autoFocus={state === 'reopened'} />
        </Toast>
      ) : (
        <Button autoFocus onClick={() => setState('reopened')}>Show message</Button>
      )}
    </Stack>
  );
};

export default App;
