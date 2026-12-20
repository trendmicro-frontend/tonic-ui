import {
  Button,
  ButtonGroup,
  Divider,
  Stack,
} from '@tonic-ui/react';

const App = () => {
  return (
    <Stack direction="row" spacing="4x">
      <Stack spacing="4x" alignItems="flex-start">
        <ButtonGroup size="sm">
          <Button>Left</Button>
          <Divider orientation="vertical" />
          <Button>Middle</Button>
          <Divider orientation="vertical" />
          <Button>Right</Button>
        </ButtonGroup>
        <ButtonGroup size="md">
          <Button>Left</Button>
          <Divider orientation="vertical" />
          <Button>Middle</Button>
          <Divider orientation="vertical" />
          <Button>Right</Button>
        </ButtonGroup>
        <ButtonGroup size="lg">
          <Button>Left</Button>
          <Divider orientation="vertical" />
          <Button>Middle</Button>
          <Divider orientation="vertical" />
          <Button>Right</Button>
        </ButtonGroup>
      </Stack>
      <Stack spacing="4x" alignItems="flex-start">
        <ButtonGroup
          size="sm"
          variant="secondary"
          sx={{
            '> *:not(:first-of-type)': {
              marginLeft: -1
            }
          }}
        >
          <Button>Left</Button>
          <Button>Middle</Button>
          <Button>Right</Button>
        </ButtonGroup>
        <ButtonGroup
          size="md"
          variant="secondary"
          sx={{
            '> *:not(:first-of-type)': {
              marginLeft: -1
            }
          }}
        >
          <Button>Left</Button>
          <Button>Middle</Button>
          <Button>Right</Button>
        </ButtonGroup>
        <ButtonGroup
          size="lg"
          variant="secondary"
          sx={{
            '> *:not(:first-of-type)': {
              marginLeft: -1
            }
          }}
        >
          <Button>Left</Button>
          <Button>Middle</Button>
          <Button>Right</Button>
        </ButtonGroup>
      </Stack>
    </Stack>
  );
};

export default App;
