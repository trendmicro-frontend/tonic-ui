import { Box } from '@tonic-ui/react';

const App = () => (
  <Box
    as="input"
    placeholder="Click Me"
    py="2x"
    px="3x"
    bg="#e0e0e0"
    borderStyle="solid"
    borderWidth="1q"
    borderColor="transparent"
    borderRadius="sm"
    outline="none"
    _focus={{
      bg: 'rgba(255, 255, 255, .92)',
      boxShadow: '0 0 0 .2rem rgba(111, 155, 244, .5)',
    }}
  />
);

export default App;
