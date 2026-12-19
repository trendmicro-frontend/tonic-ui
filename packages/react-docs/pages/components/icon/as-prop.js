import { Flex, Icon } from '@tonic-ui/react';
import { FaceSmileOIcon } from '@tonic-ui/react-icons';

const App = () => {
  return (
    <Flex columnGap="4x" alignItems="center">
      <Icon as={FaceSmileOIcon} />
      <Icon as={FaceSmileOIcon} size="6x" color="#f24c4f" />
      <Icon as={FaceSmileOIcon} size="8x" color="#faba2a" />
      <Icon as={FaceSmileOIcon} size="12x" color="#04caa1" />
    </Flex>
  );
};

export default App;
