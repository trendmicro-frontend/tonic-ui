import { ButtonBase } from '@tonic-ui/react';

const App = () => (
  <ButtonBase
    _hover={{ // same as ':hover'
      color: '#578aef',
    }}
  >
    Hover Me
  </ButtonBase>
);

export default App;
