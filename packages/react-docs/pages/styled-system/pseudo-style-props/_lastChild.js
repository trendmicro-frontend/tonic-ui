import { Box } from '@tonic-ui/react';

const App = () => {
  const borderColor = 'border.tertiary';

  return (
    <Box borderStyle="solid" borderWidth="1q" borderColor={borderColor} borderRadius="sm">
      {['One', 'Two', 'Three'].map(item => (
        <Box
          key={item}
          py="2x"
          px="3x"
          borderBottomStyle="solid"
          borderBottomWidth="1q"
          borderBottomColor={borderColor}
          _lastChild={{
            borderBottomWidth: 0,
            bg: 'foreground.primary.enabled',
            color: 'text.fixed.dark.accent',
          }}
        >
          {item}
        </Box>
      ))}
    </Box>
  );
};

export default App;
