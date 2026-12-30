import { Alert, Button, Flex, LinkButton, Stack, Text, AlertIcon, AlertContent } from '@tonic-ui/react';

const App = () => (
  <Stack direction="column" spacing="4x">
    <Alert variant="banner" status="warning">
      <AlertIcon />
      <AlertContent>
        <Flex justifyContent="space-between">
          <Text>This is a warning alert.</Text>
          <LinkButton>Learn More</LinkButton>
        </Flex>
      </AlertContent>
    </Alert>
    <Alert variant="banner" status="error">
      <AlertIcon />
      <AlertContent>
        <Flex justifyContent="space-between" mt={-1} mb={-2}>
          <Text>This is an error alert.</Text>
          <Button size="sm" variant="secondary">
            Action Button
          </Button>
        </Flex>
      </AlertContent>
    </Alert>
    <Alert variant="surface" status="warning">
      <AlertIcon />
      <AlertContent>
        <Flex justifyContent="space-between">
          <Text>This is a warning alert.</Text>
          <LinkButton>Learn More</LinkButton>
        </Flex>
      </AlertContent>
    </Alert>
    <Alert variant="surface" status="error">
      <AlertIcon />
      <AlertContent>
        <Flex justifyContent="space-between" mt={-1} mb={-2}>
          <Text>This is an error alert.</Text>
          <Button size="sm" variant="secondary">
            Action Button
          </Button>
        </Flex>
      </AlertContent>
    </Alert>
  </Stack>
);

export default App;
