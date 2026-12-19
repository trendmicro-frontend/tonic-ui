import { Box, Stack } from '@tonic-ui/react';

const App = () => (
  <Stack direction="row" spacing="2x">
    <Box
      as="button"
      bg="#6f9bf4"
      color="rgba(255, 255, 255, .92)"
      py="2x"
      px="3x"
      border={0}
      borderRadius="sm"
      cursor="pointer"
      _hover={{
        bg: '#578aef',
        color: 'rgba(255, 255, 255, .92)',
      }}
      _active={{
        bg: '#1e5ede',
        color: 'rgba(255, 255, 255, .92)',
      }}
    >
      Click Me
    </Box>
    <Box
      as="button"
      bg="#6f9bf4"
      color="rgba(255, 255, 255, .92)"
      py="2x"
      px="3x"
      border={0}
      borderRadius="sm"
      cursor="pointer"
      disabled
      _disabled={{
        cursor: 'not-allowed',
        bg: '#6f9bf4',
        color: 'rgba(255, 255, 255, .92)',
        opacity: 0.6,
      }}
      _hover={{
        bg: '#578aef',
        color: 'rgba(255, 255, 255, .92)',
      }}
      _active={{
        bg: '#1e5ede',
        color: 'rgba(255, 255, 255, .92)',
      }}
    >
      Click Me
    </Box>
  </Stack>
);

export default App;
