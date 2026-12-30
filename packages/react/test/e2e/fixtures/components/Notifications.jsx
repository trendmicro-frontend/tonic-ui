/* eslint-disable react/jsx-no-bind */
import React, { useRef, useState } from 'react';
import {
  Alert, AlertCloseButton, AlertContent, AlertDescription, AlertIcon, AlertTitle,
  Box, Button, Toast, ToastCloseButton, ToastContent, ToastDescription, ToastIcon, ToastTitle,
} from '../../../../src';

const NotificationsFixture = ({ params, record }) => {
  const [visible, setVisible] = useState(true);
  const reopen = useRef(null);
  const width = Number(params.get('width') || 480);
  return (
    <Box sx={{ width, maxWidth: '100%', display: 'flex', gap: '4x', flexDirection: 'column' }}>
      <Button ref={reopen} onClick={() => setVisible(true)}>Show alert</Button>
      {visible ? (
        <Alert
          variant="surface"
          status="warning"
          onClose={() => {
            setVisible(false);
            reopen.current?.focus();
            record({ type: 'close' });
          }}
          data-testid="alert"
        >
          <AlertIcon />
          <AlertContent>
            <AlertTitle>Review your changes</AlertTitle>
            <AlertDescription>Some changes require your attention before you continue.</AlertDescription>
            <Button onClick={() => record({ type: 'action' })}>Review</Button>
          </AlertContent>
          <AlertCloseButton />
        </Alert>
      ) : null}
      <Toast status="success" data-testid="toast" onClose={() => record({ type: 'toast-close' })}>
        <ToastIcon />
        <ToastContent>
          <ToastTitle>Saved</ToastTitle>
          <ToastDescription>Your changes have been saved successfully.</ToastDescription>
        </ToastContent>
        <ToastCloseButton />
      </Toast>
      <Alert variant="subtle" data-testid="plain">
        Inline notice
      </Alert>
    </Box>
  );
};

export default NotificationsFixture;
