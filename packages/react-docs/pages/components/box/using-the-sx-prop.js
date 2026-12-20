import { Button } from '@tonic-ui/react';

const App = () => (
  <Button
    sx={{
      backgroundColor: 'foreground.negative.enabled',
      color: 'text.fixed.dark.accent',
      _focus: {
        ':not(:active)': { // or '&:focus:not(:active)'
          backgroundColor: 'foreground.negative.enabled',
        },
      },
      _hover: { // or '&:hover'
        backgroundColor: 'foreground.negative.hovered',
      },
      _active: { // or '&:active'
        backgroundColor: 'foreground.negative.active',
      },
    }}
  >
    Button
  </Button>
);

export default App;
