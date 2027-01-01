import { Box, Collapse, LinkButton } from '@tonic-ui/react';
import { useToggle } from '@tonic-ui/react-hooks';
import { ChevronRightIcon } from '@tonic-ui/react-icons';
import CodeBlock from './CodeBlock';

const SourceCode = ({ name, code }) => {
  const [isOpen, onToggle] = useToggle(false);

  return (
    <>
      <Box mb="2x">
        <LinkButton aria-expanded={isOpen} onClick={onToggle} sx={{ gap: '1x' }}>
          <ChevronRightIcon
            aria-hidden="true"
            sx={{
              flexShrink: 0,
              transform: isOpen ? 'rotate(90deg)' : 'rotate(0deg)',
              transition: 'transform 150ms ease',
              '@media (prefers-reduced-motion: reduce)': {
                transition: 'none',
              },
            }}
          />
          {name}
        </LinkButton>
      </Box>
      <Collapse in={isOpen} unmountOnExit>
        <CodeBlock code={code} />
      </Collapse>
    </>
  );
};

export default SourceCode;
