import React from 'react';
import { Alert, AlertTitle, AlertDescription, AlertContent, AlertIcon, AlertCloseButton } from '@tonic-ui/react';

<Alert status="info" onClose={() => console.log('closed')}>
  <AlertIcon />
  <AlertContent>
    <AlertTitle>Title</AlertTitle>
    <AlertDescription>Message</AlertDescription>
  </AlertContent>
  <AlertCloseButton />
</Alert>;
