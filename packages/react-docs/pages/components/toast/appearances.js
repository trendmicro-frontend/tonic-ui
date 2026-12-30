import {
  Box,
  Button,
  Stack,
  Toast,
  useToastManager,
  ToastIcon, ToastCloseButton, ToastDescription } from '@tonic-ui/react';

const ToastSuccess = ({ onClose }) => (
  <Toast onClose={onClose} status="success">
    <ToastIcon />
    <ToastDescription>This is a success toast.</ToastDescription>
    <ToastCloseButton />
  </Toast>
);

const ToastInfo = ({ onClose }) => (
  <Toast onClose={onClose} status="info">
    <ToastIcon />
    <ToastDescription>This is an info toast.</ToastDescription>
    <ToastCloseButton />
  </Toast>
);

const ToastWarning = ({ onClose }) => (
  <Toast onClose={onClose} status="warning">
    <ToastIcon />
    <ToastDescription>This is a warning toast.</ToastDescription>
    <ToastCloseButton />
  </Toast>
);

const ToastError = ({ onClose }) => (
  <Toast onClose={onClose} status="error">
    <ToastIcon />
    <ToastDescription>This is an error toast.</ToastDescription>
    <ToastCloseButton />
  </Toast>
);

const ToastLayout = (props) => {
  const boxShadow = 'down.high';

  return (
    <Box
      fontSize="sm"
      lineHeight="sm"
      textAlign="left"
      boxShadow={boxShadow}
      {...props}
    />
  );
};

const App = () => {
  const toast = useToastManager();
  const handleClickBy = (ToastNotification) => () => {
    toast(({ onClose, placement }) => {
      const isTop = placement.includes('top');
      const toastSpacingKey = isTop ? 'pb' : 'pt';
      const styleProps = {
        [toastSpacingKey]: '2x',
        width: 320,
      };

      return (
        <ToastLayout sx={styleProps}>
          <ToastNotification onClose={onClose} />
        </ToastLayout>
      );
    }, {
      placement: 'bottom-right',
      duration: 5000,
    });
  };
  const toastComponents = [
    ToastSuccess,
    ToastInfo,
    ToastWarning,
    ToastError,
  ];

  return (
    <Stack direction="column" spacing="6x">
      {toastComponents.map((ToastNotification, idx) => (
        // eslint-disable-next-line react/no-array-index-key
        <Box key={idx}>
          <Button variant="secondary" onClick={handleClickBy(ToastNotification)}>
            Show
          </Button>
          <ToastLayout mt="4x">
            <ToastNotification />
          </ToastLayout>
        </Box>
      ))}
    </Stack>
  );
};

export default App;
