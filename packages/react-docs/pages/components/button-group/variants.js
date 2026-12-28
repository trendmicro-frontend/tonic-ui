import {
  Button,
  ButtonGroup,
  Stack,
  Text,
} from '@tonic-ui/react';

const App = () => {
  return (
    <Stack spacing="4x" alignItems="flex-start">
      {['neutral', 'outline', 'ghost', 'solid'].map((variant) => (
        <Stack key={variant} spacing="1x" alignItems="flex-start">
          <Text sx={{ color: 'text.primary' }}>{variant}</Text>
          <ButtonGroup variant={variant} role="group" aria-label={variant}>
            <Button>One</Button>
            <Button>Two</Button>
            <Button>Three</Button>
          </ButtonGroup>
        </Stack>
      ))}
    </Stack>
  );
};

export default App;
