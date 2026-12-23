import { Alert, Box, Stack, Text, AlertIcon, AlertCloseButton, AlertContent } from '@tonic-ui/react';

const App = () => (
  <Stack direction="column" spacing="4x">
    <Alert status="success">
      <AlertIcon />
      <AlertContent>
        <Box mb="1x">
          <Text fontWeight="bold">Success</Text>
        </Box>
        <Text mr={-36}>This is a success alert.</Text>
      </AlertContent>
      <AlertCloseButton />
    </Alert>
    <Alert status="info">
      <AlertIcon />
      <AlertContent>
        <Box mb="1x">
          <Text fontWeight="bold">Info</Text>
        </Box>
        <Text mr={-36}>This is an info alert.</Text>
      </AlertContent>
      <AlertCloseButton />
    </Alert>
    <Alert status="warning">
      <AlertIcon />
      <AlertContent>
        <Box mb="1x">
          <Text fontWeight="bold">Warning</Text>
        </Box>
        <Text mr={-36}>This is a warning alert.</Text>
      </AlertContent>
      <AlertCloseButton />
    </Alert>
    <Alert status="error">
      <AlertIcon />
      <AlertContent>
        <Box mb="1x">
          <Text fontWeight="bold">Error</Text>
        </Box>
        <Text mr={-36}>This is an error alert.</Text>
      </AlertContent>
      <AlertCloseButton />
    </Alert>
  </Stack>
);

export default App;
