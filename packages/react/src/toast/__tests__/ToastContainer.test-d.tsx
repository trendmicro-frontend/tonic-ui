import React, { createRef } from 'react';
import { ToastContainer, Toast, ToastIcon, ToastDescription } from '@tonic-ui/react';

// Basic usage
<ToastContainer>
  <Toast>
    <ToastIcon />
    <ToastDescription>Toast 1</ToastDescription>
  </Toast>
  <Toast>
    <ToastIcon />
    <ToastDescription>Toast 2</ToastDescription>
  </Toast>
</ToastContainer>;

// With placement
<ToastContainer placement="top">
  <Toast>
    <ToastIcon />
    <ToastDescription>Top</ToastDescription>
  </Toast>
</ToastContainer>;
<ToastContainer placement="top-left">
  <Toast>
    <ToastIcon />
    <ToastDescription>Top Left</ToastDescription>
  </Toast>
</ToastContainer>;
<ToastContainer placement="top-right">
  <Toast>
    <ToastIcon />
    <ToastDescription>Top Right</ToastDescription>
  </Toast>
</ToastContainer>;
<ToastContainer placement="bottom">
  <Toast>
    <ToastIcon />
    <ToastDescription>Bottom</ToastDescription>
  </Toast>
</ToastContainer>;
<ToastContainer placement="bottom-left">
  <Toast>
    <ToastIcon />
    <ToastDescription>Bottom Left</ToastDescription>
  </Toast>
</ToastContainer>;
<ToastContainer placement="bottom-right">
  <Toast>
    <ToastIcon />
    <ToastDescription>Bottom Right</ToastDescription>
  </Toast>
</ToastContainer>;

// Ref
const containerRef = createRef<HTMLDivElement>();
<ToastContainer ref={containerRef}>
  <Toast>
    <ToastIcon />
    <ToastDescription>Toast</ToastDescription>
  </Toast>
</ToastContainer>;
