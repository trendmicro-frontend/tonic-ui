import { Button, ButtonGroup, Flex, Text } from '@tonic-ui/react';
import { AngleLeftIcon, AngleRightIcon } from '@tonic-ui/react-icons';
import { useState } from 'react';

const App = () => {
  const [page, setPage] = useState(2);
  const pageCount = 5;

  return (
    <Flex sx={{ alignItems: 'center', gap: '3x' }}>
      <ButtonGroup role="group" aria-label="Page navigation">
        <Button sx={{ width: '8x' }} aria-label="Previous page" disabled={page === 1} onClick={() => setPage(page - 1)}>
          <AngleLeftIcon aria-hidden />
        </Button>
        <Button sx={{ width: '8x' }} aria-label="Next page" disabled={page === pageCount} onClick={() => setPage(page + 1)}>
          <AngleRightIcon aria-hidden />
        </Button>
      </ButtonGroup>
      <Text aria-live="polite">Page {page} of {pageCount}</Text>
    </Flex>
  );
};

export default App;
