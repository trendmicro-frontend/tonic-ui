import React from 'react';
import { Box, Button, ButtonGroup } from '../../../../src';

const JoinedVariants = ({ orientation }) => (
  <Box data-testid="joined" sx={{ display: 'flex', gap: '3x', borderColor: 'border.subtle' }}>
    <ButtonGroup data-testid="mixed" orientation={orientation} dir="rtl">
      <Box hidden />
      <Button variant="outline">One</Button>
      <Button variant="neutral">Two</Button>
      <Button variant="secondary">Three</Button>
      <Button variant="ghost">Four</Button>
      <Button variant="outline">Five</Button>
      <Button variant="solid">Six</Button>
      <Box hidden />
    </ButtonGroup>
    {['neutral', 'ghost', 'solid', 'outline', 'secondary'].map(variant => (
      <ButtonGroup key={variant} data-testid={variant} orientation={orientation} variant={variant}>
        <Button>One</Button>
        <Button>Two</Button>
      </ButtonGroup>
    ))}
  </Box>
);

const Layouts = () => (
  <Box sx={{ display: 'flex', flexDirection: 'column', gap: '3x', alignItems: 'flex-start', width: 300 }}>
    <ButtonGroup role="group" aria-label="Pagination" variant="outline">
      <Button sx={{ px: '5x' }}>Previous page</Button>
      <Button sx={{ px: '5x' }}>Next page</Button>
    </ButtonGroup>
    <ButtonGroup data-testid="natural">
      <Button>One</Button><Button>Much longer</Button>
    </ButtonGroup>
    <ButtonGroup data-testid="equal" equalWidth>
      {() => (<><Button>One</Button><Button>Much longer</Button></>)}
    </ButtonGroup>
    <ButtonGroup data-testid="fixed" equalWidth variant="outline" sx={{ width: 240 }}>
      <Button>One</Button><Button>Much longer</Button>
    </ButtonGroup>
    <ButtonGroup data-testid="full" equalWidth sx={{ width: '100%' }}>
      <Button>One</Button><Button>Much longer</Button>
    </ButtonGroup>
    <ButtonGroup data-testid="vertical" equalWidth orientation="vertical">
      <Button>One</Button><Button>Much longer</Button>
    </ButtonGroup>
    {['compact', 'separate'].map(layout => (
      <React.Fragment key={layout}>
        <ButtonGroup data-testid={`${layout}-horizontal`} equalWidth layout={layout}>
          <Box hidden />
          <Button>One</Button><Button>Much longer</Button>
          <Box hidden />
        </ButtonGroup>
        <ButtonGroup data-testid={`${layout}-vertical`} equalWidth layout={layout} orientation="vertical">
          <Box hidden />
          <Button>One</Button><Button>Much longer</Button>
          <Box hidden />
        </ButtonGroup>
      </React.Fragment>
    ))}
  </Box>
);

const ButtonGroupFixture = ({ params }) => params.has('orientation')
  ? <JoinedVariants orientation={params.get('orientation')} />
  : <Layouts />;

export default ButtonGroupFixture;
