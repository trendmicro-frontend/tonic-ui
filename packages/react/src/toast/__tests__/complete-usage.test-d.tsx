import React from 'react';
import { Toast, ToastTitle, ToastDescription, ToastContent, ToastIcon, ToastCloseButton } from '@tonic-ui/react';

<Toast status="info" onClose={() => console.log('closed')}>
  <ToastIcon />
  <ToastContent>
    <ToastTitle>Title</ToastTitle>
    <ToastDescription>Message</ToastDescription>
  </ToastContent>
  <ToastCloseButton />
</Toast>;
