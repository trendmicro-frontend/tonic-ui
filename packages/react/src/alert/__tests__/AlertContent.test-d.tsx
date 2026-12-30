import React, { createRef } from 'react';
import { AlertContent } from '@tonic-ui/react';

<AlertContent ref={createRef<HTMLDivElement>()}>Text</AlertContent>;
