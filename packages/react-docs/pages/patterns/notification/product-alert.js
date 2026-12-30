import {
  Alert,
  AlertCloseButton,
  Badge,
  Box,
  Button,
  ButtonBase,
  Collapse,
  Divider,
  Flex,
  Text,
  useColorMode,
  useColorStyle,
  useTheme,
  AlertIcon as NotificationAlertIcon, AlertContent } from '@tonic-ui/react';
import { AlertIcon, AngleDownIcon, AngleUpIcon, ClockIcon, Light2OIcon } from '@tonic-ui/react-icons';
import { useToggle } from '@tonic-ui/react-hooks';
import { createTransitionStyle, runIfFn } from '@tonic-ui/utils';
import { forwardRef, useEffect, useState } from 'react';

const alerts = [
  {
    variant: 'solid',
    severity: 'none',
    icon: (
      <Light2OIcon />
    ),
    sx: {
      background: 'linear-gradient(90deg, var(--tonic-color-purple-600) 0%, var(--tonic-color-blue-500) 100%)',
      color: 'white.100',
    },
    message: 'This is a promotion message.',
  },
  {
    variant: 'solid',
    severity: 'error',
    message: 'This is an error message.',
  },
  {
    variant: 'solid',
    severity: 'warning',
    message: 'This is a warning message.',
  },
  {
    variant: 'solid',
    severity: 'info',
    message: 'This is an info message.',
  },
];

const App = () => {
  const [colorStyle] = useColorStyle();
  const styleProps = {
    backgroundColor: colorStyle.background.primary,
    height: 480,
  };

  return (
    <Box
      {...styleProps}
    >
      <AlertView />
      <NavigationBar />
      <Box p="4x">
        <Text fontSize="xl" lineHeight="xl">
          Home
        </Text>
      </Box>
    </Box>
  );
};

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

const IconButton = forwardRef((props, ref) => {
  const theme = useTheme();
  const size = '8x';
  const color = 'text.fixed.light.secondary';
  const disabledColor = 'text.fixed.light.disabled';
  const activeColor = 'text.fixed.light.primary';
  const focusBorderColor = 'border.interactive.primary.focused';
  const focusColor = 'text.fixed.light.primary';
  const hoverColor = 'text.fixed.light.primary';
  const styleProps = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderStyle: 'solid',
    borderWidth: '1q',
    borderColor: 'transparent',
    color,
    width: size,
    height: size,
    transition: createTransitionStyle(['border-color', 'box-shadow', 'color'], { duration: 200 }),
    _disabled: {
      color: disabledColor,
    },
    _focus: {
      ':not(:active)': {
        borderColor: focusBorderColor,
        boxShadow: `inset 0 0 0 1px ${theme.get(`color.${focusBorderColor}`)}`,
        color: focusColor,
      },
    },
    _hover: {
      color: hoverColor,
    },
    _active: {
      color: activeColor,
    },
  };

  return (
    <ButtonBase
      ref={ref}
      {...styleProps}
      {...props}
    />
  );
});
IconButton.displayName = 'IconButton';

const AlertPagination = forwardRef((
  {
    page,
    count,
    onPrevious,
    onNext,
    ...rest
  },
  ref,
) => (
  <Flex alignItems="center" columnGap="2x" {...rest}>
    <IconButton
      disabled={page <= 1}
      onClick={onPrevious}
    >
      <AngleUpIcon />
    </IconButton>
    <Text color="text.fixed.light.primary">
      {page}/{count}
    </Text>
    <IconButton
      disabled={page >= count}
      onClick={onNext}
    >
      <AngleDownIcon />
    </IconButton>
  </Flex>
));
AlertPagination.displayName = 'AlertPagination';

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

const AlertView = () => {
  const [page, setPage] = useState(1);
  const alert = alerts[page - 1] ?? {};

  return (
    <CollapseToggle>
      {({ onClose }) => (
        <Alert
          variant={
            alert.variant === 'solid' ? 'banner' : alert.variant === 'outline' ? 'surface' : alert.variant
          }
          status={alert.severity}
          onClose={onClose}
          sx={alert.sx}
        >
          <NotificationAlertIcon>{alert.icon}</NotificationAlertIcon>
          <AlertContent>
            <Flex alignItems="center" justifyContent="space-between" columnGap="4x">
              <Text>{alert.message}</Text>
              <Flex columnGap="4x">
                <AlertSolidActionButton my="-1x">Action</AlertSolidActionButton>
                <AlertPagination
                  page={page}
                  count={alerts.length}
                  onPrevious={() => setPage(Math.max(1, page - 1))}
                  onNext={() => setPage(Math.min(alerts.length, page + 1))}
                  my="-2x"
                />
              </Flex>
            </Flex>
          </AlertContent>
          <AlertCloseButton data-test="alert-close-button" />
        </Alert>
      )}
    </CollapseToggle>
  );
};

const NavigationBar = (props) => {
  const [colorStyle] = useColorStyle();
  const styleProps = {
    backgroundColor: colorStyle.background.secondary,
    height: '12x',
    alignItems: 'center',
    justifyContent: 'space-between',
  };
  const [date, setDate] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => {
      setDate(new Date());
    }, 1000);

    return () => {
      clearInterval(t);
    };
  }, []);

  return (
    <Flex
      {...styleProps}
      {...props}
    >
      <Flex alignItems="center" ml="5x">
        <Text fontSize="2xl" lineHeight="2xl">
          Product Name
        </Text>
        <Divider orientation="vertical" height="5x" mx="2x" />
        <Text fontSize="sm" lineHeight="sm">
          Home
        </Text>
      </Flex>
      <Flex height="100%">
        <NavItem columnGap="2x">
          <ClockIcon />
          <Text>{date.toLocaleDateString()}</Text>
          <Text>{date.toLocaleTimeString()}</Text>
        </NavItem>
        <NavItemDivider />
        <NavItem as={Box}>
          <Badge content={null}>
            <AlertIcon />
          </Badge>
        </NavItem>
      </Flex>
    </Flex>
  );
};

const NavItem = (props) => {
  const [colorMode] = useColorMode();
  const [colorStyle] = useColorStyle({ colorMode });
  const styleProps = {
    display: 'inline-flex',
    alignItems: 'center',
    backgroundColor: colorStyle.background.secondary,
    px: '4x',
    height: '100%',
    _hover: {
      backgroundColor: colorStyle.background.highlighted,
    },
    _selected: {
      backgroundColor: colorStyle.background.selected,
    },
  };

  return (
    <ButtonBase
      {...styleProps}
      {...props}
    />
  );
};

const NavItemDivider = (props) => {
  const styleProps = {
    borderLeftColor: 'border.tertiary',
    height: '100%',
  };

  return (
    <Divider
      orientation="vertical"
      {...styleProps}
      {...props}
    />
  );
};

export default App;
