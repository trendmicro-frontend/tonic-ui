import { render } from '@tonic-ui/react/test-utils/render';
import { testA11y } from '@tonic-ui/react/test-utils/accessibility';
import { Tabs, TabList, Tab, TabPanels, TabPanel, TonicProvider, createTheme } from '@tonic-ui/react/src';
import React from 'react';

describe('Tabs', () => {
  it.each([
    ['horizontal', true],
    ['horizontal', false],
    ['vertical', true],
    ['vertical', false],
  ])('uses the 1.5 border for filled %s tabs with CSS variables enabled: %s', (orientation, useCSSVariables) => {
    const theme = createTheme({
      space: { '4x': '28px', '10q': '16px' },
      borderWidth: { 1.5: '2px', 2: '5px' },
    });
    const { getByRole } = render(
      <TonicProvider theme={theme} useCSSVariables={useCSSVariables}>
        <Tabs variant="filled" orientation={orientation}>
          <TabList><Tab>Filled Tab</Tab></TabList>
        </Tabs>
      </TonicProvider>
    );
    const tab = getByRole('tab', { name: 'Filled Tab' });
    const border = useCSSVariables ? 'var(--tonic-borderWidth-1\\.5)' : '2px';
    const horizontalSpacing = useCSSVariables ? 'var(--tonic-space-4x)' : '28px';
    const verticalSpacing = useCSSVariables ? 'var(--tonic-space-10q)' : '16px';
    const hoverBorder = useCSSVariables ? 'var(--tonic-borderWidth-2)' : '5px';
    expect(tab).toHaveStyleRule('border-width', border);
    expect(tab).toHaveStyleRule('padding-right', `calc(${horizontalSpacing} - ${border})`);
    expect(tab).toHaveStyleRule('padding-bottom', `calc(${verticalSpacing} - ${border})`);
    const hover = { target: ':hover' };
    const selected = { target: '[aria-selected=true]' };
    if (orientation === 'horizontal') {
      expect(tab).toHaveStyleRule('margin-right', `calc(${border} * -1)`);
      expect(tab).toHaveStyleRule('border-top-width', hoverBorder, hover);
      expect(tab).toHaveStyleRule('border-top-width', hoverBorder, selected);
      expect(tab).toHaveStyleRule('padding-top', `calc(${verticalSpacing} - ${hoverBorder})`, hover);
    } else {
      expect(tab).toHaveStyleRule('margin-bottom', `calc(${border} * -1)`);
      expect(tab).toHaveStyleRule('border-left-width', hoverBorder, hover);
      expect(tab).toHaveStyleRule('border-left-width', hoverBorder, selected);
      expect(tab).toHaveStyleRule('padding-left', `calc(${horizontalSpacing} - ${hoverBorder})`, hover);
    }
  });

  it('does not resolve a quarter-millimeter border as a second size token', () => {
    const theme = createTheme({ size: { '1q': '2px' }, borderWidth: { 2: '1q' }, space: { '10q': '16px' } });
    const { getByRole } = render(
      <TonicProvider theme={theme} useCSSVariables={false}>
        <Tabs variant="filled">
          <TabList><Tab>Filled Tab</Tab></TabList>
        </Tabs>
      </TonicProvider>
    );
    const tab = getByRole('tab');
    for (const target of [':hover', '[aria-selected=true]']) {
      expect(tab).toHaveStyleRule('border-top-width', '1q', { target });
      expect(tab).toHaveStyleRule('padding-top', 'calc(16px - 1q)', { target });
    }
  });

  it('should render correctly', async () => {
    const renderOptions = {};
    const { container } = render((
      <Tabs>
        <TabList>
          <Tab>TAB 1</Tab>
          <Tab>TAB 2</Tab>
          <Tab disabled>TAB 3</Tab>
        </TabList>
        <TabPanels px="3x" py="2x">
          <TabPanel>
            Tab Panel 1
          </TabPanel>
          <TabPanel>
            Tab Panel 2
          </TabPanel>
          <TabPanel>
            Tab Panel 3
          </TabPanel>
        </TabPanels>
      </Tabs>
    ), renderOptions);

    expect(container).toMatchSnapshot();

    await testA11y(container);
  });
});
