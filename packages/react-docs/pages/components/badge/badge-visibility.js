import {
  Badge,
  Box,
  Button,
  ButtonGroup,
  Flex,
  Space,
  Stack,
  Switch,
  Text,
  TextLabel,
} from '@tonic-ui/react';
import { AddIcon, AlertIcon, MinusIcon } from '@tonic-ui/react-icons';
import { useState } from 'react';

const App = () => {
  const [count, setCount] = useState(1);
  const [showDot, setShowDot] = useState(true);

  return (
    <Stack mt="1x" direction="column" spacing="8x">
      <Flex alignItems="center">
        <Box mr="8x">
          <Badge content={count > 0 ? count : null}>
            <AlertIcon />
          </Badge>
        </Box>
        <ButtonGroup
          variant="secondary"
          sx={{
            '> *:not(:first-of-type)': {
              marginLeft: -1
            }
          }}
        >
          <Button
            aria-label="decrease"
            onClick={() => {
              setCount(Math.max(count - 1, 0));
            }}
            width="8x"
          >
            <MinusIcon />
          </Button>
          <Button
            aria-label="increase"
            onClick={() => {
              setCount(Math.max(count + 1, 0));
            }}
            width="8x"
          >
            <AddIcon />
          </Button>
        </ButtonGroup>
      </Flex>
      <Flex alignItems="center">
        <Box mr="8x">
          <Badge
            variant="dot"
            sx={{ display: showDot ? 'inline-flex' : 'none' }}
          >
            <AlertIcon />
          </Badge>
        </Box>
        <TextLabel cursor="pointer">
          <Flex alignItems="center">
            <Switch
              size="md"
              checked={showDot}
              onChange={() => {
                setShowDot(!showDot);
              }}
            />
            <Space width="2x" />
            <Text userSelect="none">Show Badge</Text>
          </Flex>
        </TextLabel>
      </Flex>
    </Stack>
  );
};

export default App;
