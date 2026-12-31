import { useMergeRefs, useOnceWhen } from '@tonic-ui/react-hooks';
import { ariaAttr, isNullish, runIfFn, warnDeprecatedProps } from '@tonic-ui/utils';
import { ensureFiniteNumber } from 'ensure-type';
import React, { Children, forwardRef, isValidElement, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Box } from '../box';
import { useDefaultProps } from '../default-props';
import useShallowMemo from '../utils/useShallowMemo';
import { Collapse } from '../transitions';
import { useSlot } from '../slot';
import { Descendant, useDescendant } from '../utils/descendant';
import { TreeItemContext } from './context';
import { useTreeItemStyle } from './styles';
import useTreeContext from './useTreeContext';

/**
 * The context object passed to the `render` prop function.
 * @typedef {import('./useTreeItemContext').TreeItemContextValue} TreeItemRenderContext
 */

/**
 * @typedef {Object} TreeItemProps
 * @property {React.ReactNode} [children] - The content of the tree item, typically nested `TreeItem` elements rendered inside the internal transition slot when the item is expandable.
 * @property {boolean} [disabled] - If `true`, the tree item is disabled.
 * @property {string} [id] - The `id` attribute of the tree item. If not provided, it is derived from the parent `Tree` id and the `nodeId` prop.
 * @property {string} nodeId - The unique id of the tree item node within the `Tree`.
 * @property {(context: TreeItemRenderContext) => React.ReactNode} render - Renders the content of the tree item. It receives the tree item context (the `useTreeItemContext` value) as argument.
 * @property {{ transition?: object }} [slotProps] - Props forwarded to the internal transition slot.
 * @property {{ transition?: React.ElementType }} [slots] - Slot components. `slots.transition` replaces the default `Collapse`.
 * @property {React.ElementType} [TransitionComponent=Collapse] - **Deprecated.** Use `slots.transition` instead. The component used for the transition.
 * @property {{ appear?: boolean; timeout?: number | { appear?: number; enter?: number; exit?: number } }} [TransitionProps] - **Deprecated.** Use `slotProps.transition` instead. Props applied to the transition element.
 */

/**
 * @type {ForwardRefComponent<'div', TreeItemProps>}
 */

const TreeItem = forwardRef((inProps, ref) => {
  const {
    TransitionComponent, // deprecated
    TransitionProps, // deprecated
    slots = {},
    slotProps = {},
    children,
    disabled: disabledProp,
    id: idAttrProp,
    nodeId,
    render,
    ...rest
  } = useDefaultProps({ props: inProps, name: 'TreeItem' });

  { // deprecation warning
    const prefix = `${TreeItem.displayName}:`;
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

  const shallowMemo = useShallowMemo();
  const {
    focusNode,
    getIsNodeDisabled,
    getIsNodeExpanded,
    getIsNodeFocused,
    getIsNodeSelected,
    registerNode,
    selectNode,
    selectRange,
    toggleSelection,
    toggleExpansion,
    treeId,
    unregisterNode,
  } = useTreeContext();
  const contentRef = useRef();
  const [element, setElement] = useState(null);
  const combinedRef = useMergeRefs(setElement, ref);
  const idAttr = useMemo(() => {
    if (!isNullish(idAttrProp)) {
      return idAttrProp;
    }

    if (treeId && nodeId) {
      return `${treeId}-${nodeId}`;
    }

    return null;
  }, [idAttrProp, treeId, nodeId]);
  const { index, parentDepth, parentId } = useDescendant(element);
  const nodeDepth = ensureFiniteNumber(parentDepth) + 1;
  const validChildren = Children.toArray(children)
    .filter(child => {
      return isValidElement(child) || typeof child === 'string' || typeof child === 'number';
    });
  const isExpandable = (validChildren.length > 0);
  const isDisabled = getIsNodeDisabled ? getIsNodeDisabled(nodeId) : false;
  const isExpanded = getIsNodeExpanded ? getIsNodeExpanded(nodeId) : false;
  const isFocused = getIsNodeFocused ? getIsNodeFocused(nodeId) : false;
  const isSelected = getIsNodeSelected ? getIsNodeSelected(nodeId) : false;

  useEffect(() => {
    if (typeof registerNode === 'function' && typeof unregisterNode === 'function' && index !== -1) {
      registerNode({
        depth: nodeDepth,
        focus: () => {
          requestAnimationFrame(() => {
            const el = contentRef.current;
            el && el.focus();
          });
        },
        id: nodeId,
        idAttr,
        isDisabled: Boolean(disabledProp),
        isExpandable,
        parentId,
      });

      return () => {
        unregisterNode(nodeId);
      };
    }

    return undefined;
  }, [registerNode, unregisterNode, index, nodeDepth, nodeId, idAttr, disabledProp, isExpandable, parentId]);

  const selectHandler = useCallback(() => {
    const isDisabled = getIsNodeDisabled(nodeId);
    const isFocused = getIsNodeFocused(nodeId);

    if (isDisabled) {
      return;
    }

    if (!isFocused) {
      focusNode(nodeId);
    }

    selectNode(nodeId);
  }, [nodeId, getIsNodeDisabled, getIsNodeFocused, focusNode, selectNode]);

  const selectRangeHandler = useCallback(() => {
    const isDisabled = getIsNodeDisabled(nodeId);
    const isFocused = getIsNodeFocused(nodeId);

    if (isDisabled) {
      return;
    }

    if (!isFocused) {
      focusNode(nodeId);
    }

    // When performing a range selection, the `start` parameter is assigned the value of `lastSelectedNode.current`
    const end = nodeId;
    selectRange({ end });
  }, [nodeId, getIsNodeDisabled, getIsNodeFocused, focusNode, selectRange]);

  const toggleExpansionHandler = useCallback(() => {
    const isDisabled = getIsNodeDisabled(nodeId);

    if (isDisabled) {
      return;
    }

    // Note: We do not focus the node when toggling expansion state

    toggleExpansion(nodeId);
  }, [nodeId, getIsNodeDisabled, toggleExpansion]);

  const toggleSelectionHandler = useCallback(() => {
    const isDisabled = getIsNodeDisabled(nodeId);
    const isFocused = getIsNodeFocused(nodeId);

    if (isDisabled) {
      return;
    }

    if (!isFocused) {
      focusNode(nodeId);
    }

    toggleSelection(nodeId);
  }, [nodeId, getIsNodeDisabled, getIsNodeFocused, focusNode, toggleSelection]);

  const styleProps = useTreeItemStyle();

  const [TransitionSlot, transitionSlotProps] = useSlot({
    name: 'transition',
    ownerName: TreeItem.displayName,
    props: {
      appear: false,
      role: 'group',
      unmountOnExit: true,
    },
    slot: slots.transition ?? TransitionComponent ?? Collapse,
    slotProps: { ...TransitionProps, ...slotProps.transition },
  });

  const context = shallowMemo({
    contentRef, // internal use only
    isDisabled,
    isExpandable,
    isExpanded,
    isFocused,
    isSelected,
    nodeId,
    nodeDepth,
    select: selectHandler,
    selectRange: selectRangeHandler,
    toggleExpansion: toggleExpansionHandler,
    toggleSelection: toggleSelectionHandler,
  });

  return (
    <TreeItemContext.Provider value={context}>
      <Box
        ref={combinedRef}
        aria-disabled={ariaAttr(isDisabled)}
        aria-expanded={ariaAttr(isExpanded)}
        aria-selected={ariaAttr(isSelected)}
        id={idAttr}
        role="treeitem"
        {...styleProps}
        {...rest}
      >
        {runIfFn(render, context)}
        {!!isExpandable && (
          <Descendant
            depth={nodeDepth}
            id={nodeId}
          >
            <TransitionSlot
              {...transitionSlotProps}
              in={isExpanded}
            >
              {children}
            </TransitionSlot>
          </Descendant>
        )}
      </Box>
    </TreeItemContext.Provider>
  );
});

TreeItem.displayName = 'TreeItem';

export default TreeItem;
