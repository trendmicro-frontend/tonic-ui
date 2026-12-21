import {
  Button,
  Flex,
} from '@tonic-ui/react';

const App = () => (
  <Flex sx={{ flexWrap: 'wrap', gap: '4x' }}>
    <Button variant="emphasis">Emphasis</Button>
    <Button variant="solid">Solid</Button>
    <Button variant="neutral">Neutral</Button>
    <Button variant="outline">Outline</Button>
    <Button variant="ghost">Ghost</Button>
  </Flex>
);

export default App;
