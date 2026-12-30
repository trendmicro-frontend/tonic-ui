import {
  Text,
  Tooltip,
} from '@tonic-ui/react';
import {
  CodeIcon,
  ColorIcon,
  FileImageOIcon,
  RocketIcon,
  SearchOIcon,
  SVGIcon,
  ToolsConfigurationIcon,
  UserTeamIcon,
  WidgetsIcon,
  WorkspaceIcon,
} from '@tonic-ui/react-icons';
import { MutedText } from '../experiments/muted-text';
import { designTokenPages } from './design-token-pages.mjs';

export const routes = [
  {
    title: 'Getting started',
    icon: (props) => (
      <RocketIcon size="4x" {...props} />
    ),
    routes: [
      { title: 'Installation', path: 'getting-started/installation' },
      { title: 'Installation for PR build', path: 'getting-started/installation-for-pr-builds' },
      { title: 'Usage', path: 'getting-started/usage' },
      { title: 'AI assistant with MCP', path: 'getting-started/mcp' },
      { title: 'Versions', path: 'getting-started/versions' },
    ],
  },
  {
    title: 'Foundations',
    icon: (props) => (
      <ToolsConfigurationIcon size="4x" {...props} />
    ),
    routes: [
      { title: 'COLOR MODE', heading: true },
      { title: 'Overview', path: 'components/color-mode' },
      { title: 'DarkMode', path: 'components/color-mode/dark-mode' },
      { title: 'LightMode', path: 'components/color-mode/light-mode' },
      { title: 'InvertedMode', path: 'components/color-mode/inverted-mode' },
      { title: 'useColorMode', path: 'components/color-mode/useColorMode' },

      { title: 'COLOR STYLE', heading: true },
      { title: 'Overview', path: 'components/color-style' },
      { title: 'useColorStyle', path: 'components/color-style/useColorStyle' },

      { title: 'ENVIRONMENT', heading: true },
      { title: 'Overview', path: 'components/environment' },
      { title: 'useEnvironment', path: 'components/environment/useEnvironment' },

      { title: 'CUSTOMIZATION', heading: true },
      { title: 'The sx prop', path: 'getting-started/the-sx-prop' },
      { title: 'Theme tokens', path: 'customization/theme-tokens' },
      { title: 'CSS theme variables', path: 'customization/css-theme-variables' },
      { title: 'Overriding component structure', path: 'customization/overriding-component-structure' },

      { title: 'INTEGRATION', heading: true },
      { title: 'Micro frontend architecture', path: 'integrations/micro-frontend' },
      { title: 'CDN loading strategies and local fallback', path: 'integrations/cdn' },
      { title: 'Content Security Policy (CSP)', path: 'customization/content-security-policy' },
      { title: 'Shadow DOM', path: 'customization/shadow-dom' },

      { title: 'MIGRATION', heading: true },
      {
        title: 'Migrating to singular theme keys',
        path: 'migrations/migrating-to-singular-theme-keys',
      },
      {
        title: 'Migrating color tokens from v2 to v3',
        path: 'migrations/migrating-color-tokens-from-v2-to-v3',
      },
      {
        title: 'Migrating from v2 to v3',
        path: 'migrations/migrating-from-v2-to-v3',
      },
      { title: 'Migrating from v1 to v2', path: 'migrations/migrating-from-v1-to-v2' },
      { title: 'Migrating from v0 to v1', path: 'migrations/migrating-from-v0-to-v1' },
    ],
  },
  {
    title: 'Components',
    icon: (props) => (
      <WidgetsIcon {...props} />
    ),
    routes: [
      { title: 'Overview', path: 'components' },

      { title: 'ACTIONS', heading: true },
      {
        title: 'Button',
        path: 'components/button',
        render: () => {
          return (
            <Tooltip label={<Text>tag: button</Text>}>
              <CodeIcon cursor="default" />
            </Tooltip>
          );
        },
      },
      { title: 'ButtonGroup', path: 'components/button-group' },
      {
        title: 'LinkButton',
        path: 'components/link-button',
        render: () => {
          return (
            <Tooltip label={<Text>tag: button</Text>}>
              <CodeIcon cursor="default" />
            </Tooltip>
          );
        },
      },
      {
        title: 'ButtonBase',
        path: 'components/button-base',
        render: () => {
          return (
            <Tooltip label={<Text>tag: button</Text>}>
              <CodeIcon cursor="default" />
            </Tooltip>
          );
        },
      },
      { title: 'ButtonBox', path: 'components/button-box' },

      { title: 'INPUTS', heading: true },
      {
        title: 'Input',
        path: 'components/input',
        render: () => {
          return (
            <Tooltip label={<Text>tag: input</Text>}>
              <CodeIcon cursor="default" />
            </Tooltip>
          );
        },
      },
      {
        title: 'Textarea',
        path: 'components/textarea',
        render: () => {
          return (
            <Tooltip label={<Text>tag: textarea</Text>}>
              <CodeIcon cursor="default" />
            </Tooltip>
          );
        },
      },
      {
        title: 'SearchInput',
        path: 'components/search-input',
        render: () => {
          return (
            <Tooltip label={<Text>tag: input</Text>}>
              <CodeIcon cursor="default" />
            </Tooltip>
          );
        },
      },
      { title: 'Autocomplete', path: 'components/autocomplete' },
      { title: 'Dropdown', path: 'components/dropdown' },
      {
        title: 'Select',
        path: 'components/select',
        render: () => {
          return (
            <Tooltip label={<Text>tag: select</Text>}>
              <CodeIcon cursor="default" />
            </Tooltip>
          );
        },
      },
      {
        title: 'Checkbox',
        path: 'components/checkbox',
        render: () => {
          return (
            <Tooltip label={<Text>tag: input</Text>}>
              <CodeIcon cursor="default" />
            </Tooltip>
          );
        },
      },
      { title: 'CheckboxGroup', path: 'components/checkbox-group' },
      {
        title: 'Radio',
        path: 'components/radio',
        render: () => {
          return (
            <Tooltip label={<Text>tag: input</Text>}>
              <CodeIcon cursor="default" />
            </Tooltip>
          );
        },
      },
      { title: 'RadioGroup', path: 'components/radio-group' },
      {
        title: 'Switch',
        path: 'components/switch',
        render: () => {
          return (
            <Tooltip label={<Text>tag: input</Text>}>
              <CodeIcon cursor="default" />
            </Tooltip>
          );
        },
      },
      { title: 'Date pickers', path: 'components/date-pickers' },
      { title: 'DatePicker', path: 'components/date-pickers/date-picker' },
      { title: 'DateCalendar', path: 'components/date-pickers/date-calendar' },
      { title: 'FormControl', path: 'components/form-control' },
      { title: 'InputGroup', path: 'components/input-group' },
      {
        title: 'InputControl',
        path: 'components/input-control',
        render: () => {
          return (
            <Tooltip label={<Text>tag: input</Text>}>
              <CodeIcon cursor="default" />
            </Tooltip>
          );
        },
      },
      {
        title: 'InputBase',
        path: 'components/input-base',
        render: () => {
          return (
            <Tooltip label={<Text>tag: input</Text>}>
              <CodeIcon cursor="default" />
            </Tooltip>
          );
        },
      },

      { title: 'DATA DISPLAY', heading: true },
      { title: 'Table', path: 'components/table' },
      { title: 'Badge', path: 'components/badge' },
      { title: 'Tag', path: 'components/tag' },
      { title: 'Accordion', path: 'components/accordion' },
      { title: 'Divider', path: 'components/divider' },

      { title: 'LAYOUT', heading: true },
      { title: 'Box', path: 'components/box' },
      { title: 'Flex', path: 'components/flex' },
      { title: 'Stack', path: 'components/stack' },
      { title: 'Grid', path: 'components/grid' },
      { title: 'Space', path: 'components/space' },

      { title: 'TYPOGRAPHY', heading: true },
      { title: 'Text', path: 'components/text' },
      { title: 'Highlight', path: 'components/highlight' },
      { title: 'Truncate', path: 'components/truncate' },
      {
        title: 'TextLabel',
        path: 'components/text-label',
        render: () => {
          return (
            <Tooltip label={<Text>tag: label</Text>}>
              <CodeIcon cursor="default" />
            </Tooltip>
          );
        },
      },
      {
        title: 'List',
        path: 'components/list',
        render: () => {
          return (
            <Tooltip label={<Text>tag: ul</Text>}>
              <CodeIcon cursor="default" />
            </Tooltip>
          );
        },
      },
      {
        title: 'Code',
        path: 'components/code',
        render: () => {
          return (
            <Tooltip label={<Text>tag: code</Text>}>
              <CodeIcon cursor="default" />
            </Tooltip>
          );
        },
      },
      {
        title: 'Mark',
        path: 'components/mark',
        render: () => {
          return (
            <Tooltip label={<Text>tag: mark</Text>}>
              <CodeIcon cursor="default" />
            </Tooltip>
          );
        },
      },

      { title: 'NAVIGATION', heading: true },
      { title: 'Menu', path: 'components/menu' },
      { title: 'Tabs', path: 'components/tabs' },
      { title: 'Pagination', path: 'components/pagination' },
      { title: 'usePagination', path: 'components/pagination/usePagination' },
      { title: 'Tree', path: 'components/tree' },
      {
        title: 'ButtonLink',
        path: 'components/button-link',
        render: () => {
          return (
            <Tooltip label={<Text>tag: a</Text>}>
              <CodeIcon cursor="default" />
            </Tooltip>
          );
        },
      },
      {
        title: 'ExternalLink',
        path: 'components/external-link',
        render: () => {
          return (
            <Tooltip label={<Text>tag: a</Text>}>
              <CodeIcon cursor="default" />
            </Tooltip>
          );
        },
      },
      {
        title: 'InternalLink',
        path: 'components/internal-link',
        render: () => {
          return (
            <Tooltip label={<Text>tag: a</Text>}>
              <CodeIcon cursor="default" />
            </Tooltip>
          );
        },
      },
      {
        title: 'Link',
        path: 'components/link',
        render: () => {
          return (
            <Tooltip label={<Text>tag: a</Text>}>
              <CodeIcon cursor="default" />
            </Tooltip>
          );
        },
      },

      { title: 'FEEDBACK', heading: true },
      { title: 'Alert', path: 'components/alert' },
      { title: 'Toast', path: 'components/toast' },
      { title: 'ToastManager', path: 'components/toast-manager' },
      { title: 'useToastManager', path: 'components/toast-manager/useToastManager' },
      { title: 'Spinner', path: 'components/spinner' },
      { title: 'Progress', path: 'components/progress' },
      { title: 'Skeleton', path: 'components/skeleton' },

      { title: 'OVERLAYS', heading: true },
      { title: 'Modal', path: 'components/modal' },
      { title: 'Drawer', path: 'components/drawer' },
      { title: 'Popover', path: 'components/popover' },
      { title: 'Tooltip', path: 'components/tooltip' },
      { title: 'OverflowTooltip', path: 'components/overflow-tooltip' },

      { title: 'MEDIA AND ICONS', heading: true },
      {
        title: 'Icon',
        path: 'components/icon',
        render: () => {
          return (
            <Tooltip label={<Text>tag: svg</Text>}>
              <CodeIcon cursor="default" />
            </Tooltip>
          );
        },
      },
      {
        title: 'Image',
        path: 'components/image',
        render: () => {
          return (
            <Tooltip label={<Text>tag: img</Text>}>
              <CodeIcon cursor="default" />
            </Tooltip>
          );
        },
      },
      {
        title: 'SVGIcon',
        path: 'components/svg-icon',
        render: () => {
          return (
            <Tooltip label={<Text>tag: svg</Text>}>
              <CodeIcon cursor="default" />
            </Tooltip>
          );
        },
      },

      { title: 'TRANSITIONS', heading: true },
      { title: 'Transitions', path: 'components/transitions' },
      { title: 'Collapse', path: 'components/transitions/collapse' },
      { title: 'Fade', path: 'components/transitions/fade' },
      { title: 'Slide', path: 'components/transitions/slide' },
      { title: 'Grow', path: 'components/transitions/grow' },
      { title: 'Scale', path: 'components/transitions/scale' },
      { title: 'Zoom', path: 'components/transitions/zoom' },

      { title: 'UTILITIES', heading: true },
      { title: 'Portal', path: 'components/portal' },
      { title: 'PortalManager', path: 'components/portal-manager' },
      { title: 'usePortalManager', path: 'components/portal-manager/usePortalManager' },
      { title: 'Scrollbar', path: 'components/scrollbar' },
      { title: 'VisuallyHidden', path: 'components/visually-hidden' },
      { title: 'ResizeHandle', path: 'components/resize-handle' },
      { title: 'CSSBaseline', path: 'components/css-baseline' },
      { title: 'useSlot', path: 'components/slot/useSlot' },
    ],
  },
  {
    title: 'Patterns',
    icon: (props) => (
      <SVGIcon viewBox="0 0 32 32" size="4x" {...props}>
        <path d="M8,20H4.73A1.9735,1.9735,0,0,0,3,19a2,2,0,0,0,0,4A1.9735,1.9735,0,0,0,4.73,22H8Z" />
        <path d="M29,9a1.9735,1.9735,0,0,0-1.73,1H24v2h3.27A1.9991,1.9991,0,1,0,29,9Z" />
        <path d="M25.4141,5,21,.5859,16.5859,5,20,8.4141V18h2V8.4141ZM21,3.4141,22.5859,5,21,6.5859,19.4141,5Z" />
        <path d="M12,23.5859V14H10v9.5859L6.5859,27,11,31.4141,15.4141,27ZM9.4141,27,11,25.4141,12.5859,27,11,28.5859Z" />
        <path d="M18,10H8.4141L5,6.5859.5859,11,5,15.4141,8.4141,12H18ZM5,12.5859,3.4141,11,5,9.4141,6.5859,11Z" />
        <path d="M13,3A2,2,0,0,0,9,3,1.9733,1.9733,0,0,0,10,4.73V8h2V4.73A1.9733,1.9733,0,0,0,13,3Z" />
        <path d="M22,27.2705V24H20v3.27a2,2,0,1,0,2,0Z" />
        <path d="M31.4141,21,27,16.5859,23.5859,20H14v2h9.5859L27,25.4141ZM27,19.4141,28.5859,21,27,22.5859,25.4141,21Z" />
      </SVGIcon>
    ),
    routes: [
      { title: 'Notification', path: 'patterns/notification' },
      { title: 'Table display', path: 'patterns/table-display' },
    ],
  },
  {
    title: 'Component API',
    dividerBefore: true,
    icon: (props) => (
      <CodeIcon size="4x" {...props} />
    ),
    routes: [
      { title: 'Overview', path: 'component-api/overview' },

      { title: 'COMPONENTS', heading: true },
      { title: 'Accordion', path: 'component-api/components/accordion', guide: 'components/accordion' },
      { title: 'AccordionBody', path: 'component-api/components/accordion-body', guide: 'components/accordion' },
      { title: 'AccordionContent', path: 'component-api/components/accordion-content', guide: 'components/accordion' },
      { title: 'AccordionHeader', path: 'component-api/components/accordion-header', guide: 'components/accordion' },
      { title: 'AccordionItem', path: 'component-api/components/accordion-item', guide: 'components/accordion' },
      { title: 'AccordionToggle', path: 'component-api/components/accordion-toggle', guide: 'components/accordion' },
      { title: 'AccordionToggleIcon', path: 'component-api/components/accordion-toggle-icon', guide: 'components/accordion' },
      { title: 'Alert', path: 'component-api/components/alert', guide: 'components/alert' },
      { title: 'AlertCloseButton', path: 'component-api/components/alert-close-button', guide: 'components/alert' },
      { title: 'AlertTitle', path: 'component-api/components/alert-title', guide: 'components/alert' },
      { title: 'AlertIcon', path: 'component-api/components/alert-icon', guide: 'components/alert' },
      { title: 'AlertDescription', path: 'component-api/components/alert-description', guide: 'components/alert' },
      { title: 'AlertContent', path: 'component-api/components/alert-content', guide: 'components/alert' },
      { title: 'Autocomplete', path: 'component-api/components/autocomplete', guide: 'components/autocomplete' },
      { title: 'AutocompleteInput', path: 'component-api/components/autocomplete-input', guide: 'components/autocomplete' },
      { title: 'Badge', path: 'component-api/components/badge', guide: 'components/badge' },
      { title: 'Box', path: 'component-api/components/box', guide: 'components/box' },
      { title: 'Button', path: 'component-api/components/button', guide: 'components/button' },
      { title: 'ButtonBase', path: 'component-api/components/button-base', guide: 'components/button-base' },
      { title: 'ButtonBox', path: 'component-api/components/button-box', guide: 'components/button-box' },
      { title: 'ButtonGroup', path: 'component-api/components/button-group', guide: 'components/button-group' },
      { title: 'ButtonLink', path: 'component-api/components/button-link', guide: 'components/button-link' },
      { title: 'Checkbox', path: 'component-api/components/checkbox', guide: 'components/checkbox' },
      { title: 'CheckboxGroup', path: 'component-api/components/checkbox-group', guide: 'components/checkbox-group' },
      { title: 'CircularProgress', path: 'component-api/components/circular-progress', guide: 'components/progress' },
      { title: 'Code', path: 'component-api/components/code', guide: 'components/code' },
      { title: 'Collapse', path: 'component-api/components/collapse', guide: 'components/transitions/collapse' },
      { title: 'CSSBaseline', path: 'component-api/components/css-baseline', guide: 'components/css-baseline' },
      { title: 'DarkMode', path: 'component-api/components/dark-mode', guide: 'components/color-mode/dark-mode' },
      { title: 'DateCalendar', path: 'component-api/components/date-calendar', guide: 'components/date-pickers/date-calendar' },
      { title: 'DatePicker', path: 'component-api/components/date-picker', guide: 'components/date-pickers/date-picker' },
      { title: 'Divider', path: 'component-api/components/divider', guide: 'components/divider' },
      { title: 'Drawer', path: 'component-api/components/drawer', guide: 'components/drawer' },
      { title: 'DrawerBody', path: 'component-api/components/drawer-body', guide: 'components/drawer' },
      { title: 'DrawerCloseButton', path: 'component-api/components/drawer-close-button', guide: 'components/drawer' },
      { title: 'DrawerContent', path: 'component-api/components/drawer-content', guide: 'components/drawer' },
      { title: 'DrawerFooter', path: 'component-api/components/drawer-footer', guide: 'components/drawer' },
      { title: 'DrawerHeader', path: 'component-api/components/drawer-header', guide: 'components/drawer' },
      { title: 'DrawerOverlay', path: 'component-api/components/drawer-overlay', guide: 'components/drawer' },
      { title: 'Dropdown', path: 'component-api/components/dropdown', guide: 'components/dropdown' },
      { title: 'DropdownButton', path: 'component-api/components/dropdown-button', guide: 'components/dropdown' },
      { title: 'DropdownChip', path: 'component-api/components/dropdown-chip', guide: 'components/dropdown' },
      { title: 'DropdownToggle', path: 'component-api/components/dropdown-toggle', guide: 'components/dropdown' },
      { title: 'EnvironmentProvider', path: 'component-api/components/environment-provider', guide: 'components/environment' },
      { title: 'ExternalLink', path: 'component-api/components/external-link', guide: 'components/external-link' },
      { title: 'Fade', path: 'component-api/components/fade', guide: 'components/transitions/fade' },
      { title: 'Flex', path: 'component-api/components/flex', guide: 'components/flex' },
      { title: 'FormCharacterCount', path: 'component-api/components/form-character-count', guide: 'components/form-control' },
      { title: 'FormControl', path: 'component-api/components/form-control', guide: 'components/form-control' },
      { title: 'FormErrorMessage', path: 'component-api/components/form-error-message', guide: 'components/form-control' },
      { title: 'FormHelperText', path: 'component-api/components/form-helper-text', guide: 'components/form-control' },
      { title: 'FormLabel', path: 'component-api/components/form-label', guide: 'components/form-control' },
      { title: 'Grid', path: 'component-api/components/grid', guide: 'components/grid' },
      { title: 'Grow', path: 'component-api/components/grow', guide: 'components/transitions/grow' },
      { title: 'Highlight', path: 'component-api/components/highlight', guide: 'components/highlight' },
      { title: 'Icon', path: 'component-api/components/icon', guide: 'components/icon' },
      { title: 'Image', path: 'component-api/components/image', guide: 'components/image' },
      { title: 'Input', path: 'component-api/components/input', guide: 'components/input' },
      { title: 'InputAdornment', path: 'component-api/components/input-adornment', guide: 'components/input-control' },
      { title: 'InputBase', path: 'component-api/components/input-base', guide: 'components/input-base' },
      { title: 'InputControl', path: 'component-api/components/input-control', guide: 'components/input-control' },
      { title: 'InputGroup', path: 'component-api/components/input-group', guide: 'components/input-group' },
      { title: 'InputGroupAddon', path: 'component-api/components/input-group-addon', guide: 'components/input-group' },
      { title: 'InputGroupAppend', path: 'component-api/components/input-group-append', guide: 'components/input-group' },
      { title: 'InputGroupPrepend', path: 'component-api/components/input-group-prepend', guide: 'components/input-group' },
      { title: 'InternalLink', path: 'component-api/components/internal-link', guide: 'components/internal-link' },
      { title: 'InvertedMode', path: 'component-api/components/inverted-mode', guide: 'components/color-mode/inverted-mode' },
      { title: 'LightMode', path: 'component-api/components/light-mode', guide: 'components/color-mode/light-mode' },
      { title: 'LinearProgress', path: 'component-api/components/linear-progress', guide: 'components/progress' },
      { title: 'Link', path: 'component-api/components/link', guide: 'components/link' },
      { title: 'LinkButton', path: 'component-api/components/link-button', guide: 'components/link-button' },
      { title: 'List', path: 'component-api/components/list', guide: 'components/list' },
      { title: 'ListItem', path: 'component-api/components/list-item', guide: 'components/list' },
      { title: 'Mark', path: 'component-api/components/mark', guide: 'components/mark' },
      { title: 'Menu', path: 'component-api/components/menu', guide: 'components/menu' },
      { title: 'MenuButton', path: 'component-api/components/menu-button', guide: 'components/menu' },
      { title: 'MenuContent', path: 'component-api/components/menu-content', guide: 'components/menu' },
      { title: 'MenuDivider', path: 'component-api/components/menu-divider', guide: 'components/menu' },
      { title: 'MenuGroup', path: 'component-api/components/menu-group', guide: 'components/menu' },
      { title: 'MenuItem', path: 'component-api/components/menu-item', guide: 'components/menu' },
      { title: 'MenuList', path: 'component-api/components/menu-list', guide: 'components/menu' },
      { title: 'MenuToggle', path: 'component-api/components/menu-toggle', guide: 'components/menu' },
      { title: 'MenuToggleIcon', path: 'component-api/components/menu-toggle-icon', guide: 'components/menu' },
      { title: 'Modal', path: 'component-api/components/modal', guide: 'components/modal' },
      { title: 'ModalBody', path: 'component-api/components/modal-body', guide: 'components/modal' },
      { title: 'ModalCloseButton', path: 'component-api/components/modal-close-button', guide: 'components/modal' },
      { title: 'ModalContent', path: 'component-api/components/modal-content', guide: 'components/modal' },
      { title: 'ModalFooter', path: 'component-api/components/modal-footer', guide: 'components/modal' },
      { title: 'ModalHeader', path: 'component-api/components/modal-header', guide: 'components/modal' },
      { title: 'ModalOverlay', path: 'component-api/components/modal-overlay', guide: 'components/modal' },
      { title: 'Option', path: 'component-api/components/option', guide: 'components/select' },
      { title: 'OptionGroup', path: 'component-api/components/option-group', guide: 'components/select' },
      { title: 'OverflowTooltip', path: 'component-api/components/overflow-tooltip', guide: 'components/overflow-tooltip' },
      { title: 'Pagination', path: 'component-api/components/pagination', guide: 'components/pagination' },
      { title: 'PaginationItem', path: 'component-api/components/pagination-item', guide: 'components/pagination' },
      { title: 'Popover', path: 'component-api/components/popover', guide: 'components/popover' },
      { title: 'PopoverArrow', path: 'component-api/components/popover-arrow', guide: 'components/popover' },
      { title: 'PopoverBody', path: 'component-api/components/popover-body', guide: 'components/popover' },
      { title: 'PopoverContent', path: 'component-api/components/popover-content', guide: 'components/popover' },
      { title: 'PopoverFooter', path: 'component-api/components/popover-footer', guide: 'components/popover' },
      { title: 'PopoverHeader', path: 'component-api/components/popover-header', guide: 'components/popover' },
      { title: 'PopoverTrigger', path: 'component-api/components/popover-trigger', guide: 'components/popover' },
      { title: 'Portal', path: 'component-api/components/portal', guide: 'components/portal' },
      { title: 'PortalManager', path: 'component-api/components/portal-manager', guide: 'components/portal-manager' },
      { title: 'Radio', path: 'component-api/components/radio', guide: 'components/radio' },
      { title: 'RadioGroup', path: 'component-api/components/radio-group', guide: 'components/radio-group' },
      { title: 'ResizeHandle', path: 'component-api/components/resize-handle', guide: 'components/resize-handle' },
      { title: 'Scale', path: 'component-api/components/scale', guide: 'components/transitions/scale' },
      { title: 'Scrollbar', path: 'component-api/components/scrollbar', guide: 'components/scrollbar' },
      { title: 'SearchInput', path: 'component-api/components/search-input', guide: 'components/search-input' },
      { title: 'Select', path: 'component-api/components/select', guide: 'components/select' },
      { title: 'Skeleton', path: 'component-api/components/skeleton', guide: 'components/skeleton' },
      { title: 'Slide', path: 'component-api/components/slide', guide: 'components/transitions/slide' },
      { title: 'Space', path: 'component-api/components/space', guide: 'components/space' },
      { title: 'Spinner', path: 'component-api/components/spinner', guide: 'components/spinner' },
      { title: 'Stack', path: 'component-api/components/stack', guide: 'components/stack' },
      { title: 'Submenu', path: 'component-api/components/submenu', guide: 'components/menu' },
      { title: 'SubmenuContent', path: 'component-api/components/submenu-content', guide: 'components/menu' },
      { title: 'SubmenuList', path: 'component-api/components/submenu-list', guide: 'components/menu' },
      { title: 'SubmenuTrigger', path: 'component-api/components/submenu-trigger', guide: 'components/menu' },
      { title: 'SVGIcon', path: 'component-api/components/svg-icon', guide: 'components/svg-icon' },
      { title: 'Switch', path: 'component-api/components/switch', guide: 'components/switch' },
      { title: 'Tab', path: 'component-api/components/tab', guide: 'components/tabs' },
      { title: 'Table', path: 'component-api/components/table', guide: 'components/table' },
      { title: 'TableBody', path: 'component-api/components/table-body', guide: 'components/table' },
      { title: 'TableCell', path: 'component-api/components/table-cell', guide: 'components/table' },
      { title: 'TableHeader', path: 'component-api/components/table-header', guide: 'components/table' },
      { title: 'TableRow', path: 'component-api/components/table-row', guide: 'components/table' },
      { title: 'TableScrollbar', path: 'component-api/components/table-scrollbar', guide: 'components/table' },
      { title: 'TabList', path: 'component-api/components/tab-list', guide: 'components/tabs' },
      { title: 'TabPanel', path: 'component-api/components/tab-panel', guide: 'components/tabs' },
      { title: 'TabPanels', path: 'component-api/components/tab-panels', guide: 'components/tabs' },
      { title: 'Tabs', path: 'component-api/components/tabs', guide: 'components/tabs' },
      { title: 'Tag', path: 'component-api/components/tag', guide: 'components/tag' },
      { title: 'TagCloseButton', path: 'component-api/components/tag-close-button', guide: 'components/tag' },
      { title: 'Text', path: 'component-api/components/text', guide: 'components/text' },
      { title: 'Textarea', path: 'component-api/components/textarea', guide: 'components/textarea' },
      { title: 'TextLabel', path: 'component-api/components/text-label', guide: 'components/text-label' },
      { title: 'Toast', path: 'component-api/components/toast', guide: 'components/toast' },
      { title: 'ToastCloseButton', path: 'component-api/components/toast-close-button', guide: 'components/toast' },
      { title: 'ToastTitle', path: 'component-api/components/toast-title', guide: 'components/toast' },
      { title: 'ToastIcon', path: 'component-api/components/toast-icon', guide: 'components/toast' },
      { title: 'ToastDescription', path: 'component-api/components/toast-description', guide: 'components/toast' },
      { title: 'ToastContent', path: 'component-api/components/toast-content', guide: 'components/toast' },
      { title: 'ToastController', path: 'component-api/components/toast-controller', guide: 'components/toast' },
      { title: 'ToastManager', path: 'component-api/components/toast-manager', guide: 'components/toast-manager' },
      { title: 'ToastTransition', path: 'component-api/components/toast-transition', guide: 'components/toast' },
      { title: 'ToastTransitionGroup', path: 'component-api/components/toast-transition-group', guide: 'components/toast' },
      { title: 'Tooltip', path: 'component-api/components/tooltip', guide: 'components/tooltip' },
      { title: 'Transitions', path: 'component-api/components/transitions', guide: 'components/transitions' },
      { title: 'Tree', path: 'component-api/components/tree', guide: 'components/tree' },
      { title: 'TreeItem', path: 'component-api/components/tree-item', guide: 'components/tree' },
      { title: 'TreeItemContent', path: 'component-api/components/tree-item-content', guide: 'components/tree' },
      { title: 'Truncate', path: 'component-api/components/truncate', guide: 'components/truncate' },
      { title: 'VisuallyHidden', path: 'component-api/components/visually-hidden', guide: 'components/visually-hidden' },
      { title: 'Zoom', path: 'component-api/components/zoom', guide: 'components/transitions/zoom' },

      { title: 'HOOKS', heading: true },
      { title: 'useEnvironment', path: 'component-api/hooks/use-environment', guide: 'components/environment' },
      { title: 'usePagination', path: 'component-api/hooks/use-pagination', guide: 'components/pagination/usePagination' },
      { title: 'usePortalManager', path: 'component-api/hooks/use-portal-manager', guide: 'components/portal-manager/usePortalManager' },
      { title: 'useSlot', path: 'component-api/hooks/use-slot', guide: 'components/slot/useSlot' },
      { title: 'useToastManager', path: 'component-api/hooks/use-toast-manager', guide: 'components/toast-manager/useToastManager' },
      { title: 'Hooks overview', path: 'hooks' },
      { title: 'useClickOutside', path: 'hooks/useClickOutside' },
      { title: 'useConst', path: 'hooks/useConst' },
      { title: 'useCopyToClipboard', path: 'hooks/useCopyToClipboard' },
      { title: 'useEffectOnce', path: 'hooks/useEffectOnce' },
      { title: 'useEffectOnceWhen', path: 'hooks/useEffectOnceWhen' },
      { title: 'useEventCallback', path: 'hooks/useEventCallback' },
      { title: 'useEventListener', path: 'hooks/useEventListener' },
      { title: 'useHydrated', path: 'hooks/useHydrated' },
      { title: 'useId', path: 'hooks/useId' },
      { title: 'useIsomorphicEffect', path: 'hooks/useIsomorphicEffect' },
      { title: 'useLatestRef', path: 'hooks/useLatestRef' },
      { title: 'useMediaQuery', path: 'hooks/useMediaQuery' },
      { title: 'useMergeRefs', path: 'hooks/useMergeRefs' },
      { title: 'useOnce', path: 'hooks/useOnce' },
      { title: 'useOnceWhen', path: 'hooks/useOnceWhen' },
      {
        title: 'useOutsideClick',
        path: 'hooks/useOutsideClick',
        render: () => (
          <MutedText fontSize="xs" color="minorWarning.icon">deprecated</MutedText>
        ),
      },
      { title: 'usePrevious', path: 'hooks/usePrevious' },
      { title: 'useToggle', path: 'hooks/useToggle' },
    ],
  },
  {
    title: 'Icons',
    dividerBefore: true,
    icon: (props) => (
      <FileImageOIcon size="4x" {...props} />
    ),
    routes: [
      { title: 'Getting started', path: 'icons' },
      { title: 'SVGIcon', path: 'icons/svg-icon' },
    ],
  },
  {
    title: 'Styled System',
    icon: (props) => (
      <WorkspaceIcon size="4x" {...props} />
    ),
    routes: [
      { title: 'Getting started', path: 'styled-system' },
      { title: 'Style props', path: 'styled-system/style-props' },
      { title: 'Pseudo style props', path: 'styled-system/pseudo-style-props' },
      { title: 'Responsive values', path: 'styled-system/responsive-values' },
    ],
  },
  {
    title: 'Theme',
    icon: (props) => (
      <ColorIcon size="4x" {...props} />
    ),
    routes: [
      { title: 'Getting started', path: 'theme' },
      { title: 'Media queries', path: 'theme/media-queries' },
      { title: 'Container queries', path: 'theme/container-queries' },

      { title: 'DESIGN TOKENS', heading: true },
      ...Object.entries(designTokenPages).map(([title, path]) => ({ title, path })),
    ],
  },
  {
    title: 'Contributing',
    dividerBefore: true,
    icon: (props) => (
      <UserTeamIcon size="4x" {...props} />
    ),
    routes: [
      { title: 'Contributing guidelines', path: 'contributing' },
      { title: 'Pull request review', path: 'contributing/pull-request-review' },
      { title: 'Publishing', path: 'contributing/publishing' },
      { title: 'Documentation site', path: 'contributing/documentation-site' },
      {
        title: 'Components - part 1',
        path: 'contributing/components-part-1',
      },
      {
        title: 'Components - part 2',
        path: 'contributing/components-part-2',
      },
      { title: 'Icons', path: 'contributing/icons' },
    ],
  },
  {
    title: 'Experiments',
    icon: (props) => <SearchOIcon size="4x" {...props} />,
    routes: [
      { title: 'Getting started', path: 'experiments' },

      { title: 'TYPOGRAPHY', heading: true },
      { title: 'MutedText', path: 'experiments/muted-text' },

      { title: 'MISCELLANEOUS', heading: true },
      { title: 'FlexItem', path: 'experiments/flex-item' },
      { title: 'For', path: 'experiments/for' },
      { title: 'Render', path: 'experiments/render' },
    ],
  },
  {
    title: 'Playground',
    icon: (props) => {
      return (
        <SVGIcon
          size="4x"
          viewBox="0 0 512.001 512.001"
          {...props}
        >
          <path
            d="M506.429,150.022c-0.082-6.012-3.396-11.404-8.4-14.265L264.471,2.296c-5.14-3.019-11.57-3.068-16.754-0.107l-0.061,0.036
            c-0.034,0.02-0.07,0.039-0.105,0.06L13.973,135.758c-4.984,2.848-8.413,8.252-8.413,14.664v33.225
            c0,21.766,13.959,40.324,33.392,47.216v50.266c-19.433,6.892-33.392,25.45-33.392,47.216c0,27.618,22.469,50.088,50.088,50.088
            s50.088-22.469,50.088-50.088c0-21.766-13.959-40.324-33.392-47.216v-50.266c6.219-2.206,11.876-5.603,16.696-9.923
            c13.703,12.282,32.875,16.027,50.088,9.923v50.266c-19.433,6.892-33.392,25.45-33.392,47.216
            c0,27.618,22.469,50.088,50.088,50.088c27.619,0,50.088-22.469,50.088-50.088c0-21.766-13.959-40.324-33.392-47.216v-50.266
            c17.192,6.097,36.368,2.374,50.088-9.923c4.82,4.32,10.477,7.717,16.696,9.923v180.962H122.433
            c-27.618,0-50.088,22.469-50.088,50.088v33.392c0,9.221,7.475,16.696,16.696,16.696h333.92c9.221,0,16.696-7.475,16.696-16.696
            v-33.392c0-27.618-22.469-50.088-50.088-50.088H272.696V230.863c6.219-2.206,11.876-5.603,16.696-9.923
            c13.703,12.282,32.875,16.027,50.088,9.923v50.266c-19.433,6.892-33.392,25.45-33.392,47.216
            c0,27.618,22.469,50.088,50.088,50.088s50.088-22.469,50.088-50.088c0-21.766-13.959-40.324-33.392-47.216v-50.266
            c17.192,6.097,36.368,2.374,50.088-9.923c4.82,4.32,10.477,7.717,16.696,9.923v50.266c-19.433,6.892-33.392,25.45-33.392,47.216
            c0,27.618,22.469,50.088,50.088,50.088s50.088-22.469,50.088-50.088c0-21.766-13.959-40.324-33.392-47.216v-50.266
            c19.433-6.893,33.392-25.451,33.392-47.217v-33.225c0-0.009,0-0.019,0-0.028v-0.139C506.44,150.176,506.429,150.1,506.429,150.022
            z M55.649,345.04c-9.206,0-16.696-7.49-16.696-16.696c0-9.206,7.49-16.696,16.696-16.696s16.696,7.49,16.696,16.696
            C72.345,337.55,64.856,345.04,55.649,345.04z M72.345,183.646c0,9.206-7.489,16.696-16.696,16.696
            c-9.206,0-16.696-7.49-16.696-16.696V166.95h33.392V183.646z M122.433,200.342c-9.206,0-16.696-7.49-16.696-16.696V166.95h33.392
            v16.696C139.129,192.852,131.64,200.342,122.433,200.342z M155.825,345.04c-9.206,0-16.696-7.49-16.696-16.696
            c0-9.206,7.49-16.696,16.696-16.696c9.206,0,16.696,7.49,16.696,16.696C172.521,337.55,165.032,345.04,155.825,345.04z
             M147.478,133.558c-6.793,0-55.657,0-62.351,0L194.24,71.208L147.478,133.558z M205.913,183.646
            c0,9.206-7.489,16.696-16.696,16.696c-9.206,0-16.696-7.49-16.696-16.696V166.95h33.392V183.646z M389.568,445.216
            c9.207,0,16.696,7.489,16.696,16.696v16.696H105.737v-16.696c0-9.206,7.49-16.696,16.696-16.696H389.568z M272.696,183.646
            c0,9.206-7.489,16.696-16.696,16.696c-9.206,0-16.696-7.49-16.696-16.696V166.95h33.392V183.646z M189.217,133.558L256,44.512
            l66.784,89.045C308.741,133.558,203.682,133.558,189.217,133.558z M322.784,200.342c-9.206,0-16.696-7.49-16.696-16.696V166.95
            h33.392v16.696C339.48,192.852,331.992,200.342,322.784,200.342z M356.176,345.04c-9.206,0-16.696-7.49-16.696-16.696
            c0-9.206,7.49-16.696,16.696-16.696c9.206,0,16.696,7.49,16.696,16.696C372.872,337.55,365.384,345.04,356.176,345.04z
             M406.264,183.646c0,9.206-7.489,16.696-16.696,16.696c-9.206,0-16.696-7.49-16.696-16.696V166.95h33.392V183.646z
             M364.524,133.558l-46.762-62.349l109.113,62.349C420.181,133.558,371.318,133.558,364.524,133.558z M456.352,345.04
            c-9.206,0-16.696-7.49-16.696-16.696c0-9.206,7.49-16.696,16.696-16.696c9.206,0,16.696,7.49,16.696,16.696
            C473.048,337.55,465.56,345.04,456.352,345.04z M473.048,183.646c0,9.206-7.49,16.696-16.696,16.696
            c-9.206,0-16.696-7.49-16.696-16.696V166.95h33.392V183.646z"
          />
        </SVGIcon>
      );
    },
    routes: [
      { title: 'Overview', path: 'playground' },
      { title: 'Gomoku', path: 'playground/gomoku' },
      { title: 'Othello', path: 'playground/othello' },
    ],
  },
];
