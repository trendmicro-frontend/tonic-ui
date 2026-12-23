import {
  Box,
  Button,
  Flex,
  Link,
  Space,
  Stack,
  Text,
  Toast,
  useToastManager,
  ToastIcon, ToastCloseButton, ToastContent } from '@tonic-ui/react';
import { forwardRef } from 'react';

const ActionButton = forwardRef((props, ref) => (
  <Button
    ref={ref}
    variant="secondary"
    {...props}
  />
));
ActionButton.displayName = 'ActionButton';

const ToastSimple = ({ onClose }) => (
  <Toast onClose={onClose}>
    <ToastIcon />
    <ToastContent>
      <Text>This is a toast notification.</Text>
    </ToastContent>
    <ToastCloseButton />
  </Toast>
);

const ToastWithIcon = ({ onClose }) => (
  <Toast onClose={onClose} py="4x">
    <ToastIcon />
    <ToastContent>
      <Flex alignItems="flex-start">
        <Box bg="gray.400" height={48} minWidth={48} />
        <Space minWidth="4x" />
        <Text>This is a toast notification.</Text>
      </Flex>
    </ToastContent>
    <ToastCloseButton />
  </Toast>
);

const ToastWithTitle = ({ onClose }) => (
  <Toast onClose={onClose} py="4x">
    <ToastIcon />
    <ToastContent>
      <Box mb="2x">
        <Text fontWeight="bold">Notification Title</Text>
      </Box>
      <Box mr="-10x">
        <Text>This is a toast notification.</Text>
      </Box>
    </ToastContent>
    <ToastCloseButton />
  </Toast>
);

const ToastWithActionButton = ({ onClose }) => (
  <Toast onClose={onClose} py="4x">
    <ToastIcon />
    <ToastContent>
      <Box mb="6x">
        <Text>This is a toast notification.</Text>
      </Box>
      <Flex justifyContent="flex-end" mr="-10x">
        <ActionButton
          // See above for the ActionButton component
          size="sm"
        >
          Action Button
        </ActionButton>
      </Flex>
    </ToastContent>
    <ToastCloseButton />
  </Toast>
);

const ToastWithActionLink = ({ onClose }) => (
  <Toast onClose={onClose} py="4x">
    <ToastIcon />
    <ToastContent>
      <Box mb="6x">
        <Text>This is a toast notification.</Text>
      </Box>
      <Flex justifyContent="flex-end" mr="-10x">
        <Link>Action Link</Link>
      </Flex>
    </ToastContent>
    <ToastCloseButton />
  </Toast>
);

const ToastWithAllTogether = ({ onClose }) => (
  <Toast onClose={onClose} py="4x">
    <ToastIcon />
    <ToastContent>
      <Box mb="2x">
        <Text fontWeight="bold">Notification Title</Text>
      </Box>
      <Flex alignItems="flex-start" mb="6x">
        <Box bg="gray.400" height={48} minWidth={48} />
        <Space minWidth="4x" />
        <Text>This is a toast notification.</Text>
      </Flex>
      <Flex justifyContent="flex-end" mr="-10x">
        <ActionButton
          // See above for the ActionButton component
          size="sm"
        >
          Action Button
        </ActionButton>
      </Flex>
    </ToastContent>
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

  return (
    <>
      <Stack direction="column" spacing="6x">
        <Box>
          <Button
            variant="secondary"
            onClick={handleClickBy(ToastSimple)}
          >
            Show
          </Button>
          <ToastLayout mt="4x">
            <ToastSimple />
          </ToastLayout>
        </Box>
        <Box>
          <Button
            variant="secondary"
            onClick={handleClickBy(ToastWithIcon)}
          >
            Show
          </Button>
          <ToastLayout mt="4x">
            <ToastWithIcon />
          </ToastLayout>
        </Box>
        <Box>
          <Button
            variant="secondary"
            onClick={handleClickBy(ToastWithTitle)}
          >
            Show
          </Button>
          <ToastLayout mt="4x">
            <ToastWithTitle />
          </ToastLayout>
        </Box>
        <Box>
          <Button
            variant="secondary"
            onClick={handleClickBy(ToastWithActionButton)}
          >
            Show
          </Button>
          <ToastLayout mt="4x">
            <ToastWithActionButton />
          </ToastLayout>
        </Box>
        <Box>
          <Button
            variant="secondary"
            onClick={handleClickBy(ToastWithActionLink)}
          >
            Show
          </Button>
          <ToastLayout mt="4x">
            <ToastWithActionLink />
          </ToastLayout>
        </Box>
        <Box>
          <Button
            variant="secondary"
            onClick={handleClickBy(ToastWithAllTogether)}
          >
            Show
          </Button>
          <ToastLayout mt="4x">
            <ToastWithAllTogether />
          </ToastLayout>
        </Box>
      </Stack>
    </>
  );
};

export default App;
