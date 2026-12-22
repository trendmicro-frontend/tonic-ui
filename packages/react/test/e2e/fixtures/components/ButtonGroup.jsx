import React from 'react';
import { Box, Button, ButtonGroup, Divider } from '../../../../src';

const ButtonGroupFixture = () => (
  <Box sx={{ display: 'flex', flexDirection: 'column', gap: '3x', alignItems: 'flex-start', width: 300 }}>
    <ButtonGroup data-testid="natural">
      <Button>One</Button><Button>Much longer</Button>
    </ButtonGroup>
    <ButtonGroup data-testid="equal" equalWidth>
      {() => (<><Button>One</Button><Divider orientation="vertical" /><Button>Much longer</Button></>)}
    </ButtonGroup>
    <ButtonGroup data-testid="fixed" equalWidth sx={{ width: 240 }}>
      <Button>One</Button><Button>Much longer</Button>
    </ButtonGroup>
    <ButtonGroup data-testid="full" equalWidth sx={{ width: '100%' }}>
      <Button>One</Button><Button>Much longer</Button>
    </ButtonGroup>
    <ButtonGroup data-testid="vertical" equalWidth orientation="vertical">
      <Button>One</Button><Button>Much longer</Button>
    </ButtonGroup>
  </Box>
);

export default ButtonGroupFixture;
