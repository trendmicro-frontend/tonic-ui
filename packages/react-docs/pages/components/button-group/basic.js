import {
  Button,
  ButtonGroup,
  Stack,
} from '@tonic-ui/react';

const App = () => {
  return (
    <Stack spacing="4x" alignItems="flex-start">
      <ButtonGroup layout="joined">
        <Button>One</Button>
        <Button>Two</Button>
        <Button>Three</Button>
      </ButtonGroup>
      <ButtonGroup layout="compact">
        <Button>One</Button>
        <Button>Two</Button>
        <Button>Three</Button>
      </ButtonGroup>
      <ButtonGroup layout="separate">
        <Button>One</Button>
        <Button>Two</Button>
        <Button>Three</Button>
      </ButtonGroup>
    </Stack>
  );
};

export default App;
