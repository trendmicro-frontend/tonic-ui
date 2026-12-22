import {
  Button,
  ButtonGroup,
  Flex,
} from '@tonic-ui/react';

const App = () => (
  <Flex sx={{ flexWrap: 'wrap', gap: '4x' }}>
    {['outline', 'solid', 'ghost'].map(variant => (
      <ButtonGroup key={variant} orientation="vertical" variant={variant} role="group" aria-label={variant}>
        <Button>One</Button>
        <Button>Two</Button>
        <Button>Three</Button>
      </ButtonGroup>
    ))}
  </Flex>
);

export default App;
