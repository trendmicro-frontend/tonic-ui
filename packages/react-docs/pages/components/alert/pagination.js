import { Alert, Button, ButtonBase, Flex, Text, AlertIcon, AlertCloseButton, AlertContent } from '@tonic-ui/react';
import { ChevronDownIcon, ChevronUpIcon, SuccessIcon, InfoIcon, WarningMinorIcon, ErrorIcon } from '@tonic-ui/react-icons';
import { useRef, useState } from 'react';

const alerts = [
  { variant: 'solid', severity: 'success', icon: <SuccessIcon size="4x" />, message: 'This is a success alert' },
  { variant: 'solid', severity: 'info', icon: <InfoIcon size="4x" />, message: 'This is an info alert' },
  { variant: 'solid', severity: 'warning', icon: <WarningMinorIcon size="4x" />, message: 'This is a warning alert' },
  { variant: 'solid', severity: 'error', icon: <ErrorIcon size="4x" />, message: 'This is an error alert' },
];
const pageMin = alerts.length > 0 ? 1 : 0;
const pageMax = alerts.length > 0 ? alerts.length : 0;

const IconButton = ({ buttonRef, ...props }) => (
  <ButtonBase
    ref={buttonRef}
    color="text.secondary"
    _disabled={{
      color: 'text.disabled',
    }}
    _hover={{
      color: 'text.accent',
    }}
    {...props}
  />
);

const App = () => {
  const [page, setPage] = useState(pageMin);
  const [state, setState] = useState('initial');
  const previous = useRef(null);
  const next = useRef(null);
  const alert = alerts[page - 1] || {};

  if (state === 'closed') {
    return <Button autoFocus onClick={() => setState('reopened')}>Show notices</Button>;
  }

  const goTo = (target) => {
    setPage(target);
    if (target === pageMin) {
      next.current.focus();
    } else if (target === pageMax) {
      previous.current.focus();
    }
  };

  return (
    <Alert
      onClose={() => setState('closed')}
      variant={
        alert.variant === 'solid' ? 'banner' : alert.variant === 'outline' ? 'surface' : alert.variant
      }
      status={alert.severity}
    >
      <AlertIcon>{alert.icon}</AlertIcon>
      <AlertContent>
        <Flex justifyContent="space-between">
          <Text>{alert.message}</Text>
          <Flex columnGap="2x" alignItems="center">
            <IconButton
              buttonRef={previous}
              aria-label="Previous alert"
              autoFocus={state === 'reopened' && page > pageMin}
              disabled={page <= pageMin}
              onClick={() => goTo(page - 1)}
            >
              <ChevronUpIcon />
            </IconButton>
            <Text color="text.primary">
              {page}/{pageMax}
            </Text>
            <IconButton
              buttonRef={next}
              aria-label="Next alert"
              autoFocus={state === 'reopened' && page === pageMin}
              disabled={page >= pageMax}
              onClick={() => goTo(page + 1)}
            >
              <ChevronDownIcon />
            </IconButton>
          </Flex>
        </Flex>
      </AlertContent>
      <AlertCloseButton />
    </Alert>
  );
};

export default App;
