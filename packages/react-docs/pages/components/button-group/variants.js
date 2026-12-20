import {
  Button,
  ButtonGroup,
  Divider,
  Stack,
} from '@tonic-ui/react';

const App = () => {
  return (
    <Stack direction="column" spacing="3x">
      <ButtonGroup variant="default">
        <Button>One</Button>
        <Divider orientation="vertical" />
        <Button>Two</Button>
        <Divider orientation="vertical" />
        <Button>Three</Button>
      </ButtonGroup>
      <ButtonGroup
        variant="secondary"
        sx={{
          '> *:not(:first-of-type)': {
            marginLeft: -1
          }
        }}
      >
        <Button>One</Button>
        <Button>Two</Button>
        <Button>Three</Button>
      </ButtonGroup>
    </Stack>
  );
};

export default App;
