import {
  Alert,
  Button,
  Flex,
  Text,
  AlertIcon, AlertCloseButton, AlertContent } from '@tonic-ui/react';
import { forwardRef, useState } from 'react';

const ActionButton = forwardRef((props, ref) => (
  <Button
    ref={ref}
    variant="secondary"
    {...props}
  />
));
ActionButton.displayName = 'ActionButton';

const App = () => {
  const [state, setState] = useState('initial');
  if (state === 'closed') {
    return <Button autoFocus onClick={() => setState('reopened')}>Show alert</Button>;
  }
  return (
    <Alert variant="banner" status="error" onClose={() => setState('closed')}>
      <AlertIcon />
      <AlertContent>
        <Flex justifyContent="space-between">
          <Text>This is an alert notification with an action button.</Text>
          <ActionButton autoFocus={state === 'reopened'} size="sm">Action Button</ActionButton>
        </Flex>
      </AlertContent>
      <AlertCloseButton />
    </Alert>
  );
};

export default App;
