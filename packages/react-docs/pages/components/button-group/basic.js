import {
  Button,
  ButtonGroup,
  Divider,
  useColorMode,
} from '@tonic-ui/react';

const App = () => {
  const [colorMode] = useColorMode();
  const dividerColor = {
    dark: '#424242',
    light: '#c9c9c9',
  }[colorMode];

  return (
    <ButtonGroup>
      <Button>One</Button>
      <Divider orientation="vertical" color={dividerColor} />
      <Button>Two</Button>
      <Divider orientation="vertical" color={dividerColor} />
      <Button>Three</Button>
    </ButtonGroup>
  );
};

export default App;
