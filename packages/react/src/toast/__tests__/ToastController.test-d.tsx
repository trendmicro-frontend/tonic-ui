import React, { createRef } from 'react';
import { ToastController, Toast, ToastIcon, ToastDescription } from '@tonic-ui/react';

// Basic usage
<ToastController duration={5000}>
  <Toast>
    <ToastIcon />
    <ToastDescription>Auto-dismiss toast</ToastDescription>
  </Toast>
</ToastController>;

// Ref
const controllerRef = createRef<HTMLDivElement>();
<ToastController ref={controllerRef} duration={3000}>
  <Toast>
    <ToastIcon />
    <ToastDescription>Toast</ToastDescription>
  </Toast>
</ToastController>;
