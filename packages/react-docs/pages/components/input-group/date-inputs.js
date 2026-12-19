import { Input, InputGroup, Text } from '@tonic-ui/react';

const App = () => (
  <InputGroup variant="unstyled">
    <Input
      placeholder="YYYY"
      borderBottomStyle="solid"
      borderBottomWidth="1q"
      textAlign="center"
      width="12x"
    />
    <Text px="2x">–</Text>
    <Input
      placeholder="MM"
      borderBottomStyle="solid"
      borderBottomWidth="1q"
      textAlign="center"
      width="8x"
    />
    <Text px="2x">–</Text>
    <Input
      placeholder="DD"
      borderBottomStyle="solid"
      borderBottomWidth="1q"
      textAlign="center"
      width="8x"
    />
  </InputGroup>
);

export default App;
