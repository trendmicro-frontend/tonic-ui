import { Box } from '@tonic-ui/react';

const App = () => (
  <Box
    as="button"

    // style props
    backgroundColor="foreground.primary.enabled"
    border="none"
    borderRadius="sm"
    color="text.fixed.dark.accent"
    cursor="pointer"
    display="inline-flex"
    px="3x"
    py="2x"

    // pseudo style props
    _focus={{
      ':not(:active)': {
        backgroundColor: 'foreground.primary.enabled',
      },
    }}
    _hover={{
      backgroundColor: 'foreground.primary.hovered',
    }}
    _active={{
      backgroundColor: 'foreground.primary.active',
    }}
  >
    Primary Button
  </Box>
);

export default App;
