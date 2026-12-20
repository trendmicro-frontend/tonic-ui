import {
  Button,
  ButtonGroup,
  Divider,
} from '@tonic-ui/react';

const App = () => {
  return (
    <ButtonGroup>
      <Button>One</Button>
      <Divider orientation="vertical" />
      <Button>Two</Button>
      <Divider orientation="vertical" />
      <Button>Three</Button>
    </ButtonGroup>
  );
};

export default App;
