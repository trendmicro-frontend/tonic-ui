import { Alert, AlertCloseButton, Collapse, Text, AlertIcon, AlertContent } from '@tonic-ui/react';
import { useToggle } from '@tonic-ui/react-hooks';

const App = () => {
  const [isOpen, onClose] = useToggle(true);
  return (
    <Collapse in={isOpen} unmountOnExit>
      <Alert variant="banner" status="success" onClose={onClose}>
        <AlertIcon />
        <AlertContent>
          <Text>This is a success alert.</Text>
        </AlertContent>
        <AlertCloseButton data-test="alert-close-button" />
      </Alert>
    </Collapse>
  );
};

export default App;
