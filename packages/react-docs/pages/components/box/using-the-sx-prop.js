import { Button } from '@tonic-ui/react';

const App = () => (
  <Button
    sx={{
      backgroundColor: '#e52630',
      color: 'rgba(255, 255, 255, .92)',
      _focus: {
        ':not(:active)': { // or '&:focus:not(:active)'
          backgroundColor: '#e52630',
        },
      },
      _hover: { // or '&:hover'
        backgroundColor: '#f24c4f',
      },
      _active: { // or '&:active'
        backgroundColor: '#d71920',
      },
    }}
  >
    Button
  </Button>
);

export default App;
