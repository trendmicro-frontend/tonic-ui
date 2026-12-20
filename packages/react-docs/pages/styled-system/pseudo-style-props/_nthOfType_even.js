import { Box } from '@tonic-ui/react';

const App = () => {
  const borderColor = 'border.tertiary';

  return (
    <Box borderStyle="solid" borderWidth="1q" borderColor={borderColor} borderRadius="sm">
      {['One', 'Two', 'Three', 'Four', 'Five'].map(item => (
        <Box
          key={item}
          py="2x"
          px="3x"
          _nthOfType={{ 'even': {
            bg: 'foreground.primary.enabled',
            color: 'text.fixed.dark.accent',
          } }}
        >
          {item}
        </Box>
      ))}
    </Box>
  );
};

export default App;
