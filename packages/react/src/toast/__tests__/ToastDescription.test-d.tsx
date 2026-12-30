import React, { createRef } from 'react';
import { ToastDescription } from '@tonic-ui/react';

<ToastDescription ref={createRef<HTMLDivElement>()}>Text</ToastDescription>;
