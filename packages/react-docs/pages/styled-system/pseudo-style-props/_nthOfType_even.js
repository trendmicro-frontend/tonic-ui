import { Box, useColorMode } from '@tonic-ui/react';

const App = () => {
  const [colorMode] = useColorMode();
  const borderColor = colorMode === 'dark' ? '#424242' : '#e0e0e0';

  return (
    <Box borderStyle="solid" borderWidth="1q" borderColor={borderColor} borderRadius="sm">
      {['One', 'Two', 'Three', 'Four', 'Five'].map(item => (
        <Box
          key={item}
          py="2x"
          px="3x"
          _nthOfType={{ 'even': {
            bg: '#6f9bf4',
            color: 'rgba(255, 255, 255, .92)',
          } }}
        >
          {item}
        </Box>
      ))}
    </Box>
  );
};

export default App;
