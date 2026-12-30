import React, { createRef } from 'react';
import { ToastTitle } from '@tonic-ui/react';

<ToastTitle ref={createRef<HTMLDivElement>()}>Text</ToastTitle>;
