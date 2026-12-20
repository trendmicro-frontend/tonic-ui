import { Box, Stack } from '@tonic-ui/react';

const App = () => (
  <Stack direction="row" spacing="2x">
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
    <Box
      as="button"
      bg="foreground.primary.enabled"
      color="text.fixed.dark.accent"
      py="2x"
      px="3x"
      border={0}
      borderRadius="sm"
      cursor="pointer"
      disabled
      _disabled={{
        cursor: 'not-allowed',
        bg: 'foreground.primary.enabled',
        color: 'text.fixed.dark.accent',
        opacity: 0.6,
      }}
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
  </Stack>
);

export default App;
