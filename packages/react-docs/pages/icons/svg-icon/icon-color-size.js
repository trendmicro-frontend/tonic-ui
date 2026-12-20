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
      <CircleIcon size="1x" color="blue.100" />
      <CircleIcon size="2x" color="blue.200" />
      <CircleIcon size="3x" color="blue.300" />
      <CircleIcon size="4x" color="blue.400" />
      <CircleIcon size="5x" color="blue.500" />
      <CircleIcon size="6x" color="blue.600" />
      <CircleIcon size="7x" color="blue.700" />
      <CircleIcon size="8x" color="blue.800" />
      <CircleIcon size="9x" color="blue.900" />
      <CircleIcon size="10x" color="blue.1000" />
    </Flex>
  );
};

export default App;
