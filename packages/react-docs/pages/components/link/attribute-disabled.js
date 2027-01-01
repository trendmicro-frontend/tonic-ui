import { Link, Stack } from '@tonic-ui/react';

const App = () => (
  <Stack spacing="4x" shouldWrapChildren>
    <Link href="#" disabled>
      Link
    </Link>
    <Link href="#" disabled variant="inline">
      Inline link
    </Link>
  </Stack>
);

export default App;
