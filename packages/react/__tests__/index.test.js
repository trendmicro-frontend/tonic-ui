import * as moduleExport from '../src';

test('should match expected exports', () => {
  const expectedExports = [
    // deprecated
    'AccordionCollapse',
    'Calendar',
    'ToastProvider',
    'useToast',

    // accordion
    'Accordion',
    'AccordionBody',
    'AccordionContent',
    'AccordionHeader',
    'AccordionItem',
    'AccordionToggle',
    'AccordionToggleIcon',
    'useAccordion',
    'useAccordionItem',

    // alert
    'Alert',
    'AlertCloseButton',
    'AlertIcon',
    'AlertContent',
    'AlertDescription',
    'AlertTitle',

    // autocomplete
    'Autocomplete',
    'AutocompleteInput',

    // badge
    'Badge',

    // box
    'Box', // imported from '@tonic-ui/react-base'

    // button
    'Button',
    'ButtonBase',
    'ButtonGroup',
    'ButtonLink',
    'useButtonGroup',

    // button-box
    'ButtonBox',

    // checkbox
    'Checkbox',
    'CheckboxGroup',
    'useCheckboxGroup',

    // code
    'Code',

    // color-mode
    'ColorModeProvider',
    'DarkMode',
    'InvertedMode',
    'LightMode',
    'useColorMode',

    // color-style
    'ColorStyleProvider',
    'colorStyle',
    'useColorStyle',

    // css-baseline
    'CSSBaseline',

    // css-variables
    'CSSVariables',

    // date-pickers
    'DateCalendar',
    'DatePicker',

    // default-props
    'DefaultPropsProvider',
    'useDefaultProps',

    // divider
    'Divider',

    // drawer
    'Drawer',
    'DrawerBody',
    'DrawerCloseButton',
    'DrawerContainer',
    'DrawerContent',
    'DrawerFooter',
    'DrawerHeader',
    'DrawerOverlay',
    'useDrawer',

    // dropdown
    'Dropdown',
    'DropdownButton',
    'DropdownChip',
    'DropdownToggle',

    // environment
    'EnvironmentProvider',
    'useEnvironment',

    // flex
    'Flex',

    // form-control
    'FormCharacterCount',
    'FormControl',
    'FormErrorMessage',
    'FormHelperText',
    'FormInput',
    'FormLabel',
    'FormTextarea',
    'useFormControl',

    // grid
    'Grid',

    // highlight
    'Highlight',

    // icon
    'Icon',
    'SVGIcon', // imported from '@tonic-ui/react-icons'

    // image
    'Image',

    // input
    'Input',
    'InputAdornment',
    'InputBase',
    'InputControl',
    'InputGroup',
    'InputGroupAddon',
    'InputGroupAppend',
    'InputGroupPrepend',
    'useInputGroup',

    // link
    'Link',
    'LinkButton',
    'InternalLink',
    'ExternalLink',

    // list
    'List',
    'ListItem',

    // mark
    'Mark',

    // menu
    'Menu',
    'MenuButton',
    'MenuContent',
    'MenuDivider',
    'MenuGroup',
    'MenuItem',
    'MenuList',
    'MenuToggle',
    'MenuToggleIcon',
    'Submenu',
    'SubmenuContent',
    'SubmenuList',
    'SubmenuToggle', // deprecated
    'SubmenuTrigger',
    'useMenu',
    'useSubmenu',

    // modal
    'Modal',
    'ModalBody',
    'ModalCloseButton',
    'ModalContainer',
    'ModalContent',
    'ModalFooter',
    'ModalHeader',
    'ModalOverlay',
    'useModal',

    // pagination
    'Pagination',
    'PaginationItem',
    'usePagination',

    // popover
    'Popover',
    'PopoverArrow',
    'PopoverBody',
    'PopoverContent',
    'PopoverFooter',
    'PopoverHeader',
    'PopoverTrigger',
    'usePopover',

    // popper
    'Popper',

    // portal
    'Portal',
    'PortalManager',
    'usePortalManager',

    // progress
    'CircularProgress',
    'LinearProgress',

    // provider
    'TonicProvider',

    // radio
    'Radio',
    'RadioGroup',
    'useRadioGroup',

    // resize-handle
    'ResizeHandle',

    // search-input
    'SearchInput',

    // scrollbar
    'Scrollbar',

    // select
    'Select',
    'Option',
    'OptionGroup',

    // skeleton
    'Skeleton',

    // space
    'Space',

    // spinner
    'Spinner',

    // stack
    'Stack',

    // switch
    'Switch',

    // table
    'Table',
    'TableHeader',
    'TableHeaderCell', // deprecated
    'TableHeaderRow', // deprecated
    'TableBody',
    'TableFooter',
    'TableRow',
    'TableCell',
    'TableColumnResizeHandle', // alias of ResizeHandle
    'TableScrollbar',

    // tabs
    'Tab',
    'Tabs',
    'TabList',
    'TabPanel',
    'TabPanels',
    'useTabs',

    // tag
    'Tag',
    'TagCloseButton',

    // text
    'Text',
    'TextLabel',

    // textarea
    'Textarea',

    // theme
    'ThemeProvider',
    'createTheme',
    'theme',
    'useTheme',

    // toast
    'Toast',
    'ToastCloseButton',
    'ToastContainer',
    'ToastController',
    'ToastIcon',
    'ToastManager',
    'ToastContent',
    'ToastDescription',
    'ToastTitle',
    'ToastTransition',
    'ToastTransitionGroup',
    'useToastManager',

    // tooltip
    'Tooltip',
    'TooltipArrow',
    'TooltipContent',
    'TooltipTrigger',
    'OverflowTooltip',

    // transitions
    'Collapse',
    'Fade',
    'Grow',
    'Scale',
    'Slide',
    'Zoom',

    // tree
    'Tree',
    'TreeItem',
    'TreeItemContent',
    'TreeItemToggle',
    'TreeItemToggleIcon',
    'useTree',
    'useTreeItem',

    // truncate
    'Truncate',

    // visually-hidden
    'VisuallyHidden',

    // slot
    'useSlot',
  ];
  const receivedExports = Object.keys(moduleExport);

  expect(receivedExports.sort()).toEqual(expectedExports.sort());
});
