import { Box, Button, Flex, ResizeHandle } from '@tonic-ui/react';
import { useRef, useState } from 'react';

const App = () => {
  const [isResizing, setIsResizing] = useState(false);
  const containerRef = useRef();
  const topRef = useRef();

  const resizeTo = (height, parentHeight) => {
    const nextHeight = Math.max(parentHeight * 0.2, Math.min(height, parentHeight * 0.8));
    topRef.current.style.height = `${(nextHeight / parentHeight) * 100}%`;
  };

  const resizeBy = (delta) => {
    const height = containerRef.current.getBoundingClientRect().height;
    resizeTo(topRef.current.getBoundingClientRect().height + delta, height);
  };

  return (
    <>
      <Flex ref={containerRef} sx={{ flexDirection: 'column', height: 320, boxShadow: 'down.low' }}>
        <Flex ref={topRef} sx={{ flex: 'none', height: '50%', alignItems: 'center', justifyContent: 'center' }}>
          Top
        </Flex>
        <Box sx={{ position: 'relative' }}>
          <ResizeHandle
            axis="y"
            onResizeStart={() => setIsResizing(true)}
            onResizeEnd={() => setIsResizing(false)}
            onResize={({ clientY }) => {
              const { top, height } = containerRef.current.getBoundingClientRect();
              resizeTo(clientY - top, height);
            }}
            sx={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 0,
              borderTopStyle: 'solid',
              borderTopWidth: '1q',
              borderTopColor: 'gray.500',
              opacity: isResizing ? 1 : 0.6,
              _hover: { opacity: 1 },
            }}
          />
        </Box>
        <Flex sx={{ flex: 'auto', alignItems: 'center', justifyContent: 'center' }}>
          Bottom
        </Flex>
      </Flex>
      <Flex sx={{ gap: '2x', mt: '2x', flexWrap: 'wrap' }}>
        <Button onClick={() => resizeBy(-20)}>Decrease top panel height</Button>
        <Button onClick={() => resizeBy(20)}>Increase top panel height</Button>
      </Flex>
    </>
  );
};

export default App;
