import React, { createRef } from 'react';
import { ToastTransition, Toast, ToastIcon, ToastDescription } from '@tonic-ui/react';

// Basic usage
<ToastTransition in>
  <Toast>
    <ToastIcon />
    <ToastDescription>Animated toast</ToastDescription>
  </Toast>
</ToastTransition>;

// Ref
const transitionRef = createRef<HTMLDivElement>();
<ToastTransition ref={transitionRef} in>
  <Toast>
    <ToastIcon />
    <ToastDescription>Toast</ToastDescription>
  </Toast>
</ToastTransition>;

// With render prop (children as function) - NO manual type annotations
<ToastTransition in>
  {(state) => (
    <Toast>
      <ToastIcon />
      <ToastDescription>State: {state}</ToastDescription>
    </Toast>
  )}
</ToastTransition>;

// With easing as string
<ToastTransition in easing="ease-in-out">
  <Toast>
    <ToastIcon />
    <ToastDescription>Toast</ToastDescription>
  </Toast>
</ToastTransition>;

// With easing as object
<ToastTransition in easing={{ enter: 'ease-in', exit: 'ease-out' }}>
  <Toast>
    <ToastIcon />
    <ToastDescription>Toast</ToastDescription>
  </Toast>
</ToastTransition>;

// With timeout as number
<ToastTransition in timeout={300}>
  <Toast>
    <ToastIcon />
    <ToastDescription>Toast</ToastDescription>
  </Toast>
</ToastTransition>;

// With timeout as object
<ToastTransition in timeout={{ enter: 250, exit: 200 }}>
  <Toast>
    <ToastIcon />
    <ToastDescription>Toast</ToastDescription>
  </Toast>
</ToastTransition>;
