import { Alert, AlertCloseButton, Button, Collapse, Flex, Stack, Text, AlertIcon, AlertContent } from '@tonic-ui/react';
import { Light2OIcon } from '@tonic-ui/react-icons';
import { useToggle } from '@tonic-ui/react-hooks';
import { runIfFn } from '@tonic-ui/utils';
import { forwardRef } from 'react';

const CollapseToggle = ({
  defaultIsOpen: defaultIsOpenProp = true,
  children,
}) => {
  const [isOpen, toggleIsOpen] = useToggle(defaultIsOpenProp);
  const onOpen = () => toggleIsOpen(true);
  const onClose = () => toggleIsOpen(false);

  return (
    <Collapse in={isOpen} unmountOnExit>
      {runIfFn(children, { isOpen, onOpen, onClose })}
    </Collapse>
  );
};

const AlertOutlineActionButton = forwardRef((props, ref) => (
  <Button
    ref={ref}
    size="sm"
    variant="secondary"
    {...props}
  />
));
AlertOutlineActionButton.displayName = 'AlertOutlineActionButton';

const App = () => {
  return (
    <Stack direction="column" spacing="4x">
      <CollapseToggle>
        {({ onClose }) => (
          <Alert
            variant="surface"
            status="neutral"
            onClose={onClose}
            sx={{
              borderImageSource:
                'linear-gradient(90deg, var(--tonic-color-purple-600) 0%, var(--tonic-color-blue-500) 100%)',
              borderImageSlice: 1,
            }}
          >
            <AlertIcon>
              <Light2OIcon />
            </AlertIcon>
            <AlertContent>
              <Flex alignItems="center" justifyContent="space-between">
                <Text>This is a promotion message.</Text>
                <AlertOutlineActionButton my="-1x">Action</AlertOutlineActionButton>
              </Flex>
            </AlertContent>
            <AlertCloseButton data-test="alert-close-button" />
          </Alert>
        )}
      </CollapseToggle>
      <CollapseToggle>
        {({ onClose }) => (
          <Alert variant="surface" status="error" onClose={onClose}>
            <AlertIcon />
            <AlertContent>
              <Flex alignItems="center" justifyContent="space-between">
                <Text>This is an error message.</Text>
                <AlertOutlineActionButton my="-1x">Action</AlertOutlineActionButton>
              </Flex>
            </AlertContent>
            <AlertCloseButton data-test="alert-close-button" />
          </Alert>
        )}
      </CollapseToggle>
      <CollapseToggle>
        {({ onClose }) => (
          <Alert variant="surface" status="warning" onClose={onClose}>
            <AlertIcon />
            <AlertContent>
              <Flex alignItems="center" justifyContent="space-between">
                <Text>This is a warning message.</Text>
                <AlertOutlineActionButton my="-1x">Action</AlertOutlineActionButton>
              </Flex>
            </AlertContent>
            <AlertCloseButton data-test="alert-close-button" />
          </Alert>
        )}
      </CollapseToggle>
      <CollapseToggle>
        {({ onClose }) => (
          <Alert variant="surface" status="info" onClose={onClose}>
            <AlertIcon />
            <AlertContent>
              <Flex alignItems="center" justifyContent="space-between">
                <Text>This is an info message.</Text>
                <AlertOutlineActionButton my="-1x">Action</AlertOutlineActionButton>
              </Flex>
            </AlertContent>
            <AlertCloseButton data-test="alert-close-button" />
          </Alert>
        )}
      </CollapseToggle>
      <CollapseToggle>
        {({ onClose }) => (
          <Alert variant="surface" status="success" onClose={onClose}>
            <AlertIcon />
            <AlertContent>
              <Flex alignItems="center" justifyContent="space-between">
                <Text>This is a success message.</Text>
              </Flex>
            </AlertContent>
            <AlertCloseButton data-test="alert-close-button" />
          </Alert>
        )}
      </CollapseToggle>
    </Stack>
  );
};

export default App;
