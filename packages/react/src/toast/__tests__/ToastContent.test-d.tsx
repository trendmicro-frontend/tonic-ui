import React, { createRef } from 'react';
import { ToastContent } from '@tonic-ui/react';

<ToastContent ref={createRef<HTMLDivElement>()}>Text</ToastContent>;
