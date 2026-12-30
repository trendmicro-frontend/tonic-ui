import React, { createRef } from 'react';
import { Alert, AlertCloseButton, AlertContent, AlertDescription, AlertIcon, AlertTitle } from '@tonic-ui/react';

<Alert ref={createRef<HTMLDivElement>()} status="success">
  <AlertIcon />
  <AlertContent>
    <AlertTitle>Title</AlertTitle>
    <AlertDescription>Message</AlertDescription>
  </AlertContent>
  <AlertCloseButton />
</Alert>;
<Alert>
  {({ status, onClose }) => <AlertDescription onClick={onClose}>{status}</AlertDescription>}
</Alert>;

// @ts-expect-error - Unknown status.
<Alert status="critical" />;
<Alert variant="banner" />;
<Alert variant="surface" />;
<Alert variant="subtle" />;
// @ts-expect-error - Heading names are not variants.
<Alert variant="global" />;
// @ts-expect-error - Legacy variants are removed.
<Alert variant="solid" />;
