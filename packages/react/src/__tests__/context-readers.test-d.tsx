import * as Root from '@tonic-ui/react';

type PrivateOrRemoved =
  | 'useAccordion' |
  'useAccordionItem' |
  'useButtonGroup' |
  'useCheckboxGroup' |
  'useDrawer' |
  'useFormControl' |
  'useInputGroup' |
  'useMenu' |
  'useSubmenu' |
  'useModal' |
  'usePopover' |
  'useRadioGroup' |
  'useTabs' |
  'useTree' |
  'useTreeItem' |
  `use${string}Context`;

type ExpectNever<T extends never> = T;
type HiddenAtRoot = ExpectNever<Extract<keyof typeof Root, PrivateOrRemoved>>;
