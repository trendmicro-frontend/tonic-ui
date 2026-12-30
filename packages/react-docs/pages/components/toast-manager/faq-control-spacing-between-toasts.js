import { Box, Button, Divider, Flex, TextLabel, Toast, ToastManager, useToastManager, ToastIcon, ToastCloseButton, ToastDescription } from '@tonic-ui/react';
import { useRef, useState } from 'react';

const FormGroup = (props) => (
  <Box mb="4x" {...props} />
);

const ToastApp = () => {
  const counterRef = useRef(0);
  const toast = useToastManager();

  return (
    <Button
      onClick={() => {
        const placement = 'bottom-right';
        const isTop = placement.includes('top');
        const render = ({ data, onClose, placement }) => {
          const toastSpacingKey = isTop ? 'pb' : 'pt';
          const styleProps = {
            [toastSpacingKey]: 'var(--data-toast-spacing)',
            width: 320,
          };
          return (
            <Box sx={styleProps}>
              <Toast onClose={onClose}>
                <ToastIcon />
                <ToastDescription>This is a toast message #{data.index + 1}</ToastDescription>
                <ToastCloseButton />
              </Toast>
            </Box>
          );
        };

        // Remove the oldest toast if there are more than 3 toasts
        const toastsOfPlacement = toast.state[placement];
        if (toastsOfPlacement.length >= 3) {
          const oldestToast = isTop ? toastsOfPlacement[toastsOfPlacement.length - 1] : toastsOfPlacement[0];
          toast.close(oldestToast.id, placement);
        }

        const options = {
          placement: placement,
          duration: 30 * 1000,
          data: { // user-defined data
            index: counterRef.current++,
          },
        };
        toast(render, options);
      }}
    >
      Notify Toast
    </Button>
  );
};

const App = () => {
  const [edgeSpacing, setEdgeSpacing] = useState(16);
  const [toastSpacing, setToastSpacing] = useState(16);

  return (
    <>
      <FormGroup>
        <Box mb="2x">
          <TextLabel>
            The space to the edge of the screen
          </TextLabel>
        </Box>
        <Flex alignItems="center" columnGap="2x" mb="4x">
          <input
            aria-label="The space to the edge of the screen"
            type="range"
            min={0}
            max={64}
            step={4}
            onChange={(event) => {
              const value = parseInt(event.target.value);
              setEdgeSpacing(value);
            }}
            value={edgeSpacing}
          />
          {edgeSpacing}px
        </Flex>
      </FormGroup>
      <FormGroup>
        <Box mb="2x">
          <TextLabel>
            The space between toasts
          </TextLabel>
        </Box>
        <Flex alignItems="center" columnGap="2x" mb="4x">
          <input
            aria-label="The space between toasts"
            type="range"
            min={0}
            max={32}
            step={4}
            onChange={(event) => {
              const value = parseInt(event.target.value);
              setToastSpacing(value);
            }}
            value={toastSpacing}
          />
          {toastSpacing}px
        </Flex>
      </FormGroup>
      <Divider my="4x" />
      <ToastManager
        slotProps={{
          transition: {
            sx: {
              '--data-toast-spacing': `${toastSpacing}px`,
              '[data-toast-placement^="top"] > &:first-of-type': {
                mt: edgeSpacing, // the space to the top edge of the screen
              },
              '[data-toast-placement^="bottom"] > &:last-of-type': {
                mb: edgeSpacing, // the space to the bottom edge of the screen
              },
              '[data-toast-placement$="left"] > &': {
                ml: edgeSpacing, // the space to the left edge of the screen
              },
              '[data-toast-placement$="right"] > &': {
                mr: edgeSpacing, // the space to the right edge of the screen
              },
            },
          },
        }}
      >
        <ToastApp />
      </ToastManager>
    </>
  );
};

export default App;
