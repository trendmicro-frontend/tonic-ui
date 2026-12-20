import { ButtonBase } from '@tonic-ui/react';

const App = () => (
  <ButtonBase
    _hover={{ // same as ':hover'
      color: 'blue.500',
    }}
  >
    Hover Me
  </ButtonBase>
);

export default App;
