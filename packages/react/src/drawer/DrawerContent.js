import { useClickOutside, useMergeRefs, useOnceWhen } from '@tonic-ui/react-hooks';
import { ariaAttr, callAll, callEventHandlers, warnDeprecatedProps } from '@tonic-ui/utils';
import React, { forwardRef } from 'react';
import { useSlot } from '../slot';
import { useDefaultProps } from '../default-props';
import { Slide } from '../transitions';
import { useAnimatePresence } from '../utils/animate-presence';
import DrawerCloseButton from './DrawerCloseButton';
import {
  useDrawerContentStyle,
} from './styles';
import useDrawerContext from './useDrawerContext';

/**
 * @typedef {Object} DrawerContentProps
 * @property {React.ReactNode} [children] - The content of the drawer.
 * @property {{ closeButton?: object; transition?: object }} [slotProps] - Props forwarded to the internal slots.
 * @property {{ closeButton?: React.ElementType; transition?: React.ElementType }} [slots] - Slot components. `slots.closeButton` replaces the default `DrawerCloseButton`. `slots.transition` replaces the default `Slide`.
 * @property {React.ElementType} [TransitionComponent=Slide] - **Deprecated.** Use `slots.transition` instead. The component used for the transition.
 * @property {{ appear?: boolean; timeout?: number | { appear?: number; enter?: number; exit?: number } }} [TransitionProps] - **Deprecated.** Use `slotProps.transition` instead. Props applied to the transition element.
 */

/**
 * @type {ForwardRefComponent<'div', DrawerContentProps>}
 */
const DrawerContent = forwardRef((inProps, ref) => {
  const {
    TransitionComponent, // deprecated
    TransitionProps, // deprecated
    slots = {},
    slotProps = {},
    children,
    ...rest
  } = useDefaultProps({ props: inProps, name: 'DrawerContent' });

  { // deprecation warning
    const prefix = `${DrawerContent.displayName}:`;
    useOnceWhen(() => {
      warnDeprecatedProps('TransitionComponent', {
        prefix,
        alternative: 'slots.transition',
        willRemove: true,
      });
    }, TransitionComponent !== undefined);
    useOnceWhen(() => {
      warnDeprecatedProps('TransitionProps', {
        prefix,
        alternative: 'slotProps.transition',
        willRemove: true,
      });
    }, TransitionProps !== undefined);
  }

  const [, safeToRemove] = useAnimatePresence();
  const drawerContext = useDrawerContext(); // context might be an undefined value
  const {
    closeOnEsc,
    closeOnInteractOutside,
    isClosable,
    isOpen,
    onClose,
    onInteractOutside,
    placement,
    size,
    contentRef, // internal use only
  } = { ...drawerContext };
  const combinedRef = useMergeRefs(contentRef, ref);
  const tabIndex = -1;
  const styleProps = useDrawerContentStyle({ placement, size, tabIndex });
  const transitionDirection = {
    'left': 'right',
    'right': 'left',
    'top': 'down',
    'bottom': 'up',
  }[placement];

  const [CloseButtonSlot, closeButtonSlotProps] = useSlot({
    name: 'closeButton',
    ownerName: DrawerContent.displayName,
    props: {},
    slot: slots.closeButton ?? DrawerCloseButton,
    slotProps: slotProps.closeButton,
  });

  const [TransitionSlot, transitionSlotProps] = useSlot({
    name: 'transition',
    ownerName: DrawerContent.displayName,
    props: {
      ref: combinedRef,
      appear: !!drawerContext,
      'aria-modal': ariaAttr(true),
      role: 'dialog',
      tabIndex,
      direction: transitionDirection,
    },
    slot: slots.transition ?? TransitionComponent ?? Slide,
    slotProps: { ...TransitionProps, ...slotProps.transition },
  });

  useClickOutside(contentRef, (event) => {
    onInteractOutside?.(event);

    const shouldClose = Boolean(closeOnInteractOutside);
    if (shouldClose && !event.defaultPrevented) {
      // Close the drawer when clicking outside the content
      onClose?.(event);
    }
  }, { events: ['click'] });

  return (
    <TransitionSlot
      {...transitionSlotProps}
      {...styleProps}
      {...rest}
      in={drawerContext ? isOpen : true}
      onExited={callAll(safeToRemove, transitionSlotProps.onExited)}
      // Event handlers
      onClick={callEventHandlers(transitionSlotProps.onClick, (event) => event.stopPropagation())}
      onKeyDown={callEventHandlers(transitionSlotProps.onKeyDown, (event) => {
        if (event.key === 'Escape') {
          event.stopPropagation();

          const shouldClose = Boolean(closeOnEsc);
          if (shouldClose) {
            onClose?.(event);
          }
        }
      })}
    >
      {children}
      {!!isClosable && (
        <CloseButtonSlot {...closeButtonSlotProps} />
      )}
    </TransitionSlot>
  );
});

DrawerContent.displayName = 'DrawerContent';

export default DrawerContent;
