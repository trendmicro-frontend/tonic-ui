import { Button, ButtonGroup } from '@tonic-ui/react';

const App = () => (
  <ButtonGroup role="group" aria-label="Clipboard actions">
    <Button>Cut</Button>
    <Button>Copy</Button>
    <Button>Paste</Button>
  </ButtonGroup>
);

export default App;
