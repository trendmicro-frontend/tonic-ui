import { Flex, Icon } from '@tonic-ui/react';
import { FaceSmileOIcon } from '@tonic-ui/react-icons';

const App = () => {
  return (
    <Flex columnGap="4x" alignItems="center">
      <Icon as={FaceSmileOIcon} />
      <Icon as={FaceSmileOIcon} size="6x" color="red.500" />
      <Icon as={FaceSmileOIcon} size="8x" color="yellow.300" />
      <Icon as={FaceSmileOIcon} size="12x" color="teal.400" />
    </Flex>
  );
};

export default App;
