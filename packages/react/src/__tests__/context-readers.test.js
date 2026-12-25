import { render, screen } from '@tonic-ui/react/test-utils/render';
import React from 'react';
import { AccordionContext, AccordionItemContext } from '../accordion/context';
import { ButtonGroupContext } from '../button/context';
import { CheckboxGroupContext } from '../checkbox/context';
import { DateCalendarContext } from '../date-pickers/DateCalendar/context';
import { DatePickerContext } from '../date-pickers/DatePicker/context';
import { DrawerContext } from '../drawer/context';
import { FormControlContext } from '../form-control/context';
import { InputGroupContext } from '../input/context';
import { MenuContext, SubmenuContext } from '../menu/context';
import { ModalContext } from '../modal/context';
import { PopoverContext } from '../popover/context';
import { RadioGroupContext } from '../radio/context';
import { TableContext, TableGroupContext } from '../table/context';
import { TabsContext } from '../tabs/context';
import { TagContext } from '../tag/context';
import { ToastContext } from '../toast/context';
import { TooltipContext } from '../tooltip/context';
import { TreeContext, TreeItemContext } from '../tree/context';
import { AlertContext } from '../alert/context';
import useAccordionContext from '../accordion/useAccordionContext';
import useAccordionItemContext from '../accordion/useAccordionItemContext';
import useButtonGroupContext from '../button/useButtonGroupContext';
import useCheckboxGroupContext from '../checkbox/useCheckboxGroupContext';
import useDateCalendarContext from '../date-pickers/DateCalendar/useDateCalendarContext';
import useDatePickerContext from '../date-pickers/DatePicker/useDatePickerContext';
import useDrawerContext from '../drawer/useDrawerContext';
import useFormControlContext from '../form-control/useFormControlContext';
import useInputGroupContext from '../input/useInputGroupContext';
import useMenuContext from '../menu/useMenuContext';
import useSubmenuContext from '../menu/useSubmenuContext';
import useModalContext from '../modal/useModalContext';
import usePopoverContext from '../popover/usePopoverContext';
import useRadioGroupContext from '../radio/useRadioGroupContext';
import useTableContext from '../table/useTableContext';
import useTableGroupContext from '../table/useTableGroupContext';
import useTabsContext from '../tabs/useTabsContext';
import useTagContext from '../tag/useTagContext';
import useToastContext from '../toast/useToastContext';
import useTooltipContext from '../tooltip/useTooltipContext';
import useTreeContext from '../tree/useTreeContext';
import useTreeItemContext from '../tree/useTreeItemContext';
import useAlertContext from '../alert/useAlertContext';

describe.each([
  ['Accordion', AccordionContext, useAccordionContext],
  ['AccordionItem', AccordionItemContext, useAccordionItemContext],
  ['ButtonGroup', ButtonGroupContext, useButtonGroupContext],
  ['CheckboxGroup', CheckboxGroupContext, useCheckboxGroupContext],
  ['DateCalendar', DateCalendarContext, useDateCalendarContext],
  ['DatePicker', DatePickerContext, useDatePickerContext],
  ['Drawer', DrawerContext, useDrawerContext],
  ['FormControl', FormControlContext, useFormControlContext],
  ['InputGroup', InputGroupContext, useInputGroupContext],
  ['Menu', MenuContext, useMenuContext],
  ['Submenu', SubmenuContext, useSubmenuContext],
  ['Modal', ModalContext, useModalContext],
  ['Popover', PopoverContext, usePopoverContext],
  ['RadioGroup', RadioGroupContext, useRadioGroupContext],
  ['Table', TableContext, useTableContext],
  ['TableGroup', TableGroupContext, useTableGroupContext],
  ['Tabs', TabsContext, useTabsContext],
  ['Tag', TagContext, useTagContext],
  ['Toast', ToastContext, useToastContext],
  ['Tooltip', TooltipContext, useTooltipContext],
  ['Tree', TreeContext, useTreeContext],
  ['TreeItem', TreeItemContext, useTreeItemContext],
  ['Alert', AlertContext, useAlertContext],
])('%s context reader', (name, Context, useReader) => {
  it('reads the nearest provider and returns undefined outside it', () => {
    const Child = ({ id }) => {
      const value = useReader();
      return <span data-testid={id}>{value === undefined ? 'missing' : value.label}</span>;
    };
    render(
      <>
        <Child id="outside" />
        <Context.Provider value={{ label: 'outer' }}>
          <Child id="outer" />
          <Context.Provider value={{ label: 'inner' }}>
            <Child id="inner" />
          </Context.Provider>
        </Context.Provider>
      </>,
    );
    expect(screen.getByTestId('outside')).toHaveTextContent('missing');
    expect(screen.getByTestId('outer')).toHaveTextContent('outer');
    expect(screen.getByTestId('inner')).toHaveTextContent('inner');
  });
});
