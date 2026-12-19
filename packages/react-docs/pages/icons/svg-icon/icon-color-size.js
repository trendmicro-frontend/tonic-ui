import { Flex } from '@tonic-ui/react';
import { SVGIcon } from '@tonic-ui/react-icons';

function CircleIcon(props) {
  return (
    <SVGIcon viewBox="0 0 16 16" {...props}>
      <path d="M15 8c0 3.866-3.134 7-7 7s-7-3.134-7-7c0-3.866 3.134-7 7-7v0c3.866 0 7 3.134 7 7v0z" />,
    </SVGIcon>
  );
}

const App = () => {
  return (
    <Flex alignItems="center" columnGap="6x">
      <CircleIcon size="1x" color="#e1ebfe" />
      <CircleIcon size="2x" color="#c3d6fc" />
      <CircleIcon size="3x" color="#95b7fc" />
      <CircleIcon size="4x" color="#6f9bf4" />
      <CircleIcon size="5x" color="#578aef" />
      <CircleIcon size="6x" color="#1e5ede" />
      <CircleIcon size="7x" color="#0547cd" />
      <CircleIcon size="8x" color="#003db8" />
      <CircleIcon size="9x" color="#00349d" />
      <CircleIcon size="10x" color="#002a7e" />
    </Flex>
  );
};

export default App;
