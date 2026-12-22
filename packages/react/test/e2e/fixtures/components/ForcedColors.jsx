import React from 'react';
import { Box, Button, ButtonBase, ButtonGroup, Checkbox, Dropdown, DropdownChip, Link, Radio, Tag } from '../../../../src';

const items = [{ label: 'One', value: 'one' }];
const renderToggle = () => <DropdownChip isClosable>Filter</DropdownChip>;

const ForcedColorsFixture = () => (
  <Box sx={{ display: 'flex', flexDirection: 'column', gap: '3x', alignItems: 'flex-start' }}>
    <ButtonBase sx={{ p: '2x' }}>Base</ButtonBase>
    <ButtonGroup sx={{ overflow: 'hidden' }}>
      <Button variant="solid">Solid</Button>
      <Button variant="ghost">Ghost</Button>
    </ButtonGroup>
    <Dropdown items={items} renderToggle={renderToggle} />
    <Tag tabIndex={0}>Tag</Tag>
    <Checkbox>Unchecked</Checkbox>
    <Checkbox defaultChecked>Checked</Checkbox>
    <Checkbox indeterminate>Mixed</Checkbox>
    <Radio>Radio</Radio>
    <Link href="#target">Link</Link>
  </Box>
);

export default ForcedColorsFixture;
