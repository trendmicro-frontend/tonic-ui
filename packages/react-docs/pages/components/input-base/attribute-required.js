import { InputBase } from '@tonic-ui/react';

const App = () => (
  <InputBase
    required
    placeholder="Placeholder text"
    px="2x"
    py="1x"
    borderStyle="solid"
    borderWidth="1q"
    borderColor="transparent"
    _invalid={{
      borderColor: 'border.interactive.negative.enabled',
    }}
  />
);

export default App;
