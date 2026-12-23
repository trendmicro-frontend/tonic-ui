import React, { createRef } from 'react';
import { Toast, ToastCloseButton, ToastContent, ToastDescription, ToastIcon, ToastTitle } from '@tonic-ui/react';

<Toast ref={createRef<HTMLDivElement>()} status="success">
  <ToastIcon />
  <ToastContent>
    <ToastTitle>Title</ToastTitle>
    <ToastDescription>Message</ToastDescription>
  </ToastContent>
  <ToastCloseButton />
</Toast>;
<Toast>
  {({ status, onClose }) => <ToastDescription onClick={onClose}>{status}</ToastDescription>}
</Toast>;

// @ts-expect-error - Unknown status.
<Toast status="critical" />;
