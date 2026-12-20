import { Highlight } from '@tonic-ui/react';

const App = () => (
  <Highlight
    variant="none"
    query="highlight"
    slotProps={{
      mark: {
        sx: {
          color: 'text.fixed.dark.accent',
          backgroundColor: 'foreground.primary.enabled',
          fontWeight: 'semibold',
          px: '1x',
        },
      },
    }}
  >
    The word highlight in this text will be rendered with a different style.
  </Highlight>
);

export default App;
