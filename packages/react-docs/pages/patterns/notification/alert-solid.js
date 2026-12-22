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

const AlertSolidActionButton = forwardRef((props, ref) => (
  <Button
    ref={ref}
    size="sm"
    variant="secondary"
    sx={{
      borderColor: 'text.fixed.light.primary',
      color: 'text.fixed.light.primary',
      ':active': {
        color: 'text.fixed.light.primary',
      },
      ':focus': {
        color: 'text.fixed.light.primary',
      },
      ':hover': {
        background: 'rgba(0, 0, 0, 0.12)',
        color: 'text.fixed.light.primary',
      },
      ':hover:not(:focus)': {
        boxShadow: 'none',
      },
    }}
    {...props}
  />
));
AlertSolidActionButton.displayName = 'AlertSolidActionButton';

const App = () => {
  return (
    <Stack direction="column" spacing="4x">
      <CollapseToggle>
        {({ onClose }) => (
          <Alert
            variant="banner"
            status="neutral"
            onClose={onClose}
            sx={{
              background:
                'linear-gradient(90deg, var(--tonic-color-purple-600) 0%, var(--tonic-color-blue-500) 100%)',
              color: 'white.100',
            }}
          >
            <AlertIcon>
              <Light2OIcon />
            </AlertIcon>
            <AlertContent>
              <Flex alignItems="center" justifyContent="space-between" columnGap="4x">
                <Text>This is a promotion message.</Text>
                <AlertSolidActionButton my="-1x">Action</AlertSolidActionButton>
              </Flex>
            </AlertContent>
            <AlertCloseButton data-test="alert-close-button" />
          </Alert>
        )}
      </CollapseToggle>
      <CollapseToggle>
        {({ onClose }) => (
          <Alert variant="banner" status="error" onClose={onClose}>
            <AlertIcon />
            <AlertContent>
              <Flex alignItems="center" justifyContent="space-between" columnGap="4x">
                <Text>This is an error message.</Text>
                <AlertSolidActionButton my="-1x">Action</AlertSolidActionButton>
              </Flex>
            </AlertContent>
            <AlertCloseButton data-test="alert-close-button" />
          </Alert>
        )}
      </CollapseToggle>
      <CollapseToggle>
        {({ onClose }) => (
          <Alert variant="banner" status="warning" onClose={onClose}>
            <AlertIcon />
            <AlertContent>
              <Flex alignItems="center" justifyContent="space-between" columnGap="4x">
                <Text>This is a warning message.</Text>
                <AlertSolidActionButton my="-1x">Action</AlertSolidActionButton>
              </Flex>
            </AlertContent>
            <AlertCloseButton data-test="alert-close-button" />
          </Alert>
        )}
      </CollapseToggle>
      <CollapseToggle>
        {({ onClose }) => (
          <Alert variant="banner" status="info" onClose={onClose}>
            <AlertIcon />
            <AlertContent>
              <Flex alignItems="center" justifyContent="space-between" columnGap="4x">
                <Text>This is an info message.</Text>
                <AlertSolidActionButton my="-1x">Action</AlertSolidActionButton>
              </Flex>
            </AlertContent>
            <AlertCloseButton data-test="alert-close-button" />
          </Alert>
        )}
      </CollapseToggle>
      <CollapseToggle>
        {({ onClose }) => (
          <Alert variant="banner" status="success" onClose={onClose}>
            <AlertIcon />
            <AlertContent>
              <Flex alignItems="center" justifyContent="space-between" columnGap="4x">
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
