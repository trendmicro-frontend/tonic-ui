import {
  Alert,
  Button,
  Flex,
  Text,
  AlertIcon, AlertCloseButton, AlertContent } from '@tonic-ui/react';
import { forwardRef } from 'react';

const ActionButton = forwardRef((props, ref) => (
  <Button
    ref={ref}
    variant="secondary"
    {...props}
  />
));
ActionButton.displayName = 'ActionButton';

const App = () => {
  return (
    <Alert variant="banner" status="error">
      <AlertIcon />
      <AlertContent>
        <Flex justifyContent="space-between">
          <Text>This is an alert notification with an action button.</Text>
          <ActionButton size="sm">Action Button</ActionButton>
        </Flex>
      </AlertContent>
      <AlertCloseButton />
    </Alert>
  );
};

export default App;
