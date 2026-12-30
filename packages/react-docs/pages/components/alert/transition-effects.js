import { Alert, Box, Button, Collapse, AlertIcon, AlertCloseButton, AlertDescription } from '@tonic-ui/react';
import { useState } from 'react';

const App = () => {
  const [isOpen, setIsOpen] = useState(true);
  const handleOpen = () => setIsOpen(true);
  const handleClose = () => setIsOpen(false);

  return (
    <>
      <Collapse in={isOpen}>
        <Alert status="info" onClose={handleClose}>
          <AlertIcon />
          <AlertDescription>Click the close button on the right side.</AlertDescription>
          <AlertCloseButton />
        </Alert>
      </Collapse>
      <Box mt="4x">
        <Button onClick={handleOpen} disabled={isOpen}>
          Reopen
        </Button>
      </Box>
    </>
  );
};

export default App;
