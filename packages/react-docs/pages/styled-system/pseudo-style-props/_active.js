import { Box } from '@tonic-ui/react';

const App = () => (
  <Box
    as="button"
    bg="foreground.primary.enabled"
    color="text.fixed.dark.accent"
    py="2x"
    px="3x"
    border={0}
    borderRadius="sm"
    cursor="pointer"
    _hover={{
      bg: 'foreground.primary.hovered',
      color: 'text.fixed.dark.accent',
    }}
    _active={{
      bg: 'foreground.primary.active',
      color: 'text.fixed.dark.accent',
    }}
  >
    Click Me
  </Box>
);

export default App;
