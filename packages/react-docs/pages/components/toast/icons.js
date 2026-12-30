import { Box, Button, Stack, Toast, useToastManager, ToastIcon, ToastCloseButton, ToastDescription } from '@tonic-ui/react';
import { CheckCircleOIcon } from '@tonic-ui/react-icons';

const ToastWithDefaultIcon = ({ onClose }) => (
  <Toast onClose={onClose} status="success">
    <ToastIcon />
    <ToastDescription>This is a success toast.</ToastDescription>
    <ToastCloseButton />
  </Toast>
);

const ToastWithProprietaryIcon = ({ onClose }) => (
  <Toast onClose={onClose} status="success">
    <ToastIcon>
      <CheckCircleOIcon color="text.primary" />
    </ToastIcon>
    <ToastDescription>This is a success toast.</ToastDescription>
    <ToastCloseButton />
  </Toast>
);

const ToastWithoutIcon = ({ onClose }) => (
  <Toast onClose={onClose} status="success">
    <ToastDescription>This is a success toast.</ToastDescription>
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
  const alertToasts = [
    ToastWithDefaultIcon,
    ToastWithProprietaryIcon,
    ToastWithoutIcon,
  ];

  return (
    <Stack direction="column" spacing="6x">
      {alertToasts.map((ToastNotification, idx) => (
        // eslint-disable-next-line react/no-array-index-key
        <Box key={idx}>
          <Box mb="4x">
            <Button variant="secondary" onClick={handleClickBy(ToastNotification)}>
              Show
            </Button>
          </Box>
          <ToastLayout>
            <ToastNotification />
          </ToastLayout>
        </Box>
      ))}
    </Stack>
  );
};

export default App;
