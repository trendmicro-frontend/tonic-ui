import { Box } from '@tonic-ui/react';

const App = () => (
  <Box
    as="button"

    // style props
    backgroundColor="#1e5ede"
    border="none"
    borderRadius="sm"
    color="rgba(255, 255, 255, .92)"
    cursor="pointer"
    display="inline-flex"
    px="3x"
    py="2x"

    // pseudo style props
    _focus={{
      ':not(:active)': {
        backgroundColor: '#1e5ede',
      },
    }}
    _hover={{
      backgroundColor: '#578aef',
    }}
    _active={{
      backgroundColor: '#0547cd',
    }}
  >
    Primary Button
  </Box>
);

export default App;
