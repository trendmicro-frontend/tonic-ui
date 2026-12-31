import {
  Box,
  Flex,
  Icon,
  OverflowTooltip,
  Scrollbar,
  Spinner,
  TreeItem,
  TreeItemContent,
  TreeItemToggle,
  TreeItemToggleIcon,
  Tree,
} from '@tonic-ui/react';
import {
  useConst,
} from '@tonic-ui/react-hooks';
import {
  FolderIcon,
  FolderOpenIcon,
  ServerIcon,
} from '@tonic-ui/react-icons';
import { ensureArray } from 'ensure-type';
import { useCallback, useEffect, useState } from 'react';

const buildLoadOnDemandTreeNodes = (count) => {
  const treeNodes = Array.from({ length: count }, (_, index) => {
    const nodeId = index + 1;

    return {
      id: `${nodeId}`,
      label: `Node ${nodeId}`,
      children: [],
      loadOnDemand: true,
    };
  });

  return treeNodes;
};

const TreeItemRender = ({
  node,
  nodeDepth = 0,
  expanded,
}) => {
  const nodeId = node.id;
  const nodeLabel = node.label;
  const [childNodes, setChildNodes] = useState(ensureArray(node.children));
  const [isLoading, setIsLoading] = useState(false);
  const isExpanded = expanded.includes(nodeId);
  const loadOnDemand = node.loadOnDemand && childNodes.length === 0;

  const render = useCallback(({ isExpandable, isExpanded, isSelected, select }) => {
    const icon = (() => {
      if (isExpandable) {
        return isExpanded ? FolderOpenIcon : FolderIcon;
      }
      return ServerIcon;
    })();
    const iconColor = 'text.primary';

    return (
      <TreeItemContent
        sx={{
          // [Optional] Display a connecting line to indicate which is the last node when hovered over the tree item
          ':hover + [role="group"]': {
            position: 'relative',
            '::before': {
              backgroundColor: 'background.high',
              content: '""',
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: 20 + nodeDepth * 24 - (1 / 2), // Adjust the horizontal position based on depth
              width: 1,
            },
          },
        }}
      >
        <Flex
          flex="none"
          width="6x"
        >
          {isExpandable ? (
            <TreeItemToggle>
              {isLoading ? <Spinner size="xs" /> : <TreeItemToggleIcon />}
            </TreeItemToggle>
          ) : null}
        </Flex>
        <Icon as={icon} color={iconColor} mr="2x" />
        <OverflowTooltip label={nodeLabel}>
          {({ ref, style }) => (
            <Box
              ref={ref}
              {...style}
              flex="auto"
              fontWeight={isSelected ? 'semibold' : 'normal'}
            >
              {nodeLabel}
            </Box>
          )}
        </OverflowTooltip>
      </TreeItemContent>
    );
  }, [isLoading, nodeDepth, nodeLabel]);

  useEffect(() => {
    let timer = null;

    if (isExpanded && loadOnDemand) {
      setIsLoading(true);
      timer = setTimeout(() => {
        const childNodes = [
          {
            id: `${nodeId}.1`,
            label: `${nodeLabel}.1`,
            loadOnDemand: (nodeDepth < 2),
          },
          {
            id: `${nodeId}.2`,
            label: `${nodeLabel}.2`,
          },
        ];

        setChildNodes(childNodes);
        setIsLoading(false);

        // The following code is to update the node with the new children.
        // You can remove it if you don't want to update the node.
        node.children = childNodes;
        node.loadOnDemand = false;
      }, 500);
    }

    return () => {
      if (timer) {
        clearTimeout(timer);
      }
    };
  }, [isExpanded, loadOnDemand, node, nodeId, nodeLabel, nodeDepth]);

  return (
    <TreeItem
      nodeId={nodeId}
      render={render}
    >
      {loadOnDemand
        ? <Box key="stub" />
        : childNodes.map(node => <TreeItemRender key={node.id} node={node} nodeDepth={nodeDepth + 1} expanded={expanded} />)}
    </TreeItem>
  );
};

const App = () => {
  const [expanded, setExpanded] = useState([]);
  const treeNodes = useConst(() => buildLoadOnDemandTreeNodes(5));

  return (
    <Box
      sx={{
        // minWidth: 160,
        // maxWidth: '40%',
        boxShadow: 'down.medium',
      }}
    >
      <Scrollbar
        height={240}
        overflowY="auto"
      >
        <Tree
          aria-label="load on demand"
          expanded={expanded}
          onNodeToggle={setExpanded}
          isSelectable
          isUnselectable
        >
          {ensureArray(treeNodes).map(node => (
            <TreeItemRender
              key={node.id}
              node={node}
              expanded={expanded}
            />
          ))}
        </Tree>
      </Scrollbar>
    </Box>
  );
};

export default App;
