import { Box, Stack } from '@tonic-ui/react';

const App = () => (
  <Stack direction="row" spacing="2x">
    <Box
      as="a"
      href=""
      color="link.enabled"
      fontWeight="semibold"
      textDecoration="none"
      _hover={{
        textDecoration: 'underline',
      }}
    >
      Normal link
    </Box>
    <Box
      as="a"
      href=""
      color="link.enabled"
      fontWeight="semibold"
      textDecoration="none"
      _hover={{
        textDecoration: 'underline',
      }}
      _visited={{
        color: 'link.visited',
      }}
    >
      Visited link
    </Box>
  </Stack>
);

export default App;
