import {
  Collapse,
  Text,
  Toast,
  ToastIcon, ToastCloseButton, ToastContent } from '@tonic-ui/react';
import {
  useToggle,
} from '@tonic-ui/react-hooks';

const App = () => {
  const [isOpen, onClose] = useToggle(true);

  return (
    <Collapse in={isOpen} unmountOnExit>
      <Toast status="success" onClose={onClose} width={320}>
        <ToastIcon />
        <ToastContent>
          <Text>This is a success toast.</Text>
        </ToastContent>
        <ToastCloseButton />
      </Toast>
    </Collapse>
  );
};

export default App;
