import { Toast, ToastCloseButton, ToastContent, ToastDescription, ToastIcon, ToastTitle, Button, Stack } from '@tonic-ui/react';
import { useState } from 'react';

const App = () => {
  const [visible, setVisible] = useState(true);
  return (
    <Stack direction="column" spacing="4x">
      <Toast status="info">
        <ToastIcon />
        <ToastDescription>Information for the current task.</ToastDescription>
      </Toast>
      {visible ? (
        <Toast status="warning" onClose={() => setVisible(false)}>
          <ToastIcon />
          <ToastContent>
            <ToastTitle>Review your changes</ToastTitle>
            <ToastDescription>Save the changes before leaving this page.</ToastDescription>
          </ToastContent>
          <ToastCloseButton />
        </Toast>
      ) : (
        <Button onClick={() => setVisible(true)}>Show message</Button>
      )}
    </Stack>
  );
};

export default App;
