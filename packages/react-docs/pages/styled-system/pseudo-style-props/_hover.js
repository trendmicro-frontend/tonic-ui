import { Box } from '@tonic-ui/react';

const App = () => (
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
  >
    Hover Me
  </Box>
);

export default App;
