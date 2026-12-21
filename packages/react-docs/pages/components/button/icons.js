import { Button, Flex } from '@tonic-ui/react';
import { AddIcon, AngleRightIcon, SettingsIcon } from '@tonic-ui/react-icons';

const App = () => (
  <Flex direction="column" rowGap="4x">
    <Flex columnGap="4x">
      <Button variant="solid" width="8x" height="8x" borderRadius="circular">
        <AddIcon />
      </Button>
      <Button variant="solid" width="8x" height="8x">
        <AddIcon />
      </Button>
      <Button variant="solid" borderRadius="2rem" columnGap="2x">
        <SettingsIcon />
        Settings
      </Button>
      <Button variant="solid" columnGap="2x">
        <SettingsIcon />
        Settings
      </Button>
      <Button variant="solid" borderRadius="2rem" columnGap="2x">
        Next
        <AngleRightIcon />
      </Button>
      <Button variant="solid" columnGap="2x">
        Next
        <AngleRightIcon />
      </Button>
    </Flex>
    <Flex columnGap="4x">
      <Button width="8x" height="8x" borderRadius="circular">
        <AddIcon />
      </Button>
      <Button width="8x" height="8x">
        <AddIcon />
      </Button>
      <Button borderRadius="2rem" columnGap="2x">
        <SettingsIcon />
        Settings
      </Button>
      <Button columnGap="2x">
        <SettingsIcon />
        Settings
      </Button>
      <Button borderRadius="2rem" columnGap="2x">
        Next
        <AngleRightIcon />
      </Button>
      <Button columnGap="2x">
        Next
        <AngleRightIcon />
      </Button>
    </Flex>
    <Flex columnGap="4x">
      <Button variant="outline" width="8x" height="8x" borderRadius="circular">
        <AddIcon />
      </Button>
      <Button variant="outline" width="8x" height="8x">
        <AddIcon />
      </Button>
      <Button variant="outline" borderRadius="2rem" columnGap="2x">
        <SettingsIcon />
        Settings
      </Button>
      <Button variant="outline" columnGap="2x">
        <SettingsIcon />
        Settings
      </Button>
      <Button variant="outline" borderRadius="2rem" columnGap="2x">
        Next
        <AngleRightIcon />
      </Button>
      <Button variant="outline" columnGap="2x">
        Next
        <AngleRightIcon />
      </Button>
    </Flex>
    <Flex columnGap="4x">
      <Button variant="ghost" width="8x" height="8x" borderRadius="circular">
        <AddIcon />
      </Button>
      <Button variant="ghost" width="8x" height="8x">
        <AddIcon />
      </Button>
      <Button variant="ghost" borderRadius="2rem" columnGap="2x">
        <SettingsIcon />
        Settings
      </Button>
      <Button variant="ghost" columnGap="2x">
        <SettingsIcon />
        Settings
      </Button>
      <Button variant="ghost" borderRadius="2rem" columnGap="2x">
        Next
        <AngleRightIcon />
      </Button>
      <Button variant="ghost" columnGap="2x">
        Next
        <AngleRightIcon />
      </Button>
    </Flex>
  </Flex>
);

export default App;
