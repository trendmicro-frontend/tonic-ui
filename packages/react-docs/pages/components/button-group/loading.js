import { Button, ButtonGroup, Spinner } from '@tonic-ui/react';

const App = () => (
  <ButtonGroup variant="outline" role="group" aria-label="Document actions">
    <Button>Preview</Button>
    <Button>Download</Button>
    <Button disabled aria-busy="true" sx={{ gap: '2x' }}>
      <Spinner size="xs" aria-hidden="true" />
      Saving
    </Button>
  </ButtonGroup>
);

export default App;
