import { Button, ButtonGroup, Stack, Text } from '@tonic-ui/react';
import { useState } from 'react';

const ZoomButtons = ({ layout }) => {
  const [zoom, setZoom] = useState(100);

  return (
    <Stack spacing="2x" sx={{ alignItems: 'flex-start' }}>
      <Text>{layout}</Text>
      <ButtonGroup equalWidth layout={layout} role="group" aria-label={`Zoom: ${layout}`}>
        <Button disabled={zoom <= 10} onClick={() => setZoom(zoom - 10)}>Zoom out</Button>
        <Button onClick={() => setZoom(100)}>Reset ({zoom}%)</Button>
        <Button onClick={() => setZoom(zoom + 10)}>Zoom in</Button>
      </ButtonGroup>
    </Stack>
  );
};

const App = () => (
  <Stack spacing="4x">
    <ZoomButtons layout="joined" />
    <ZoomButtons layout="compact" />
    <ZoomButtons layout="separate" />
  </Stack>
);

export default App;
