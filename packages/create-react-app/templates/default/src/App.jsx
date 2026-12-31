import { Box, Button, Text } from '@tonic-ui/react';

function App() {
  return (
    <Box p="8x">
      <Text fontSize="2xl" fontWeight="bold" mb="4x">
        Welcome to Tonic UI!
      </Text>

      <Text mb="4x">
        Your React application is ready. Start building something amazing.
      </Text>

      <Button variant="primary">
        Get Started
      </Button>
    </Box>
  );
}

export default App;