import { Box, useColorMode } from '@tonic-ui/react';

const App = () => {
  const [colorMode] = useColorMode();
  const borderColor = colorMode === 'dark' ? 'gray:70' : 'gray:20';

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
            bg: 'blue:40',
            color: 'white:primary',
          }}
        >
          {item}
        </Box>
      ))}
    </Box>
  );
};

export default App;
