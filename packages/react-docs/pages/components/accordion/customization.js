import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionToggle,
  AccordionToggleIcon,
  Space,
  Text,
} from '@tonic-ui/react';
import { ChevronDownIcon } from '@tonic-ui/react-icons';
import { useState } from 'react';
import SkeletonBlock from '@/components/SkeletonBlock';

const App = () => {
  const borderColor = '_overlay.thinner';
  const [expandedItem, setExpandedItem] = useState(null);
  const handleToggle = item => ({ isExpanded }) => {
    setExpandedItem(isExpanded ? item : null);
  };
  const renderToggleIcon = item => (
    <AccordionToggleIcon>
      {(state, { ref, style: styleProps }) => {
        styleProps.transform = (expandedItem === item) ? 'rotate(0deg)' : 'rotate(-90deg)';
        return (<ChevronDownIcon ref={ref} size="4x" {...styleProps} />);
      }}
    </AccordionToggleIcon>
  );
  const getAccordionItemProps = item => {
    const isExpanded = expandedItem === item;
    const itemStyleProps = {
      borderStyle: 'solid',
      borderWidth: '1q',
      borderColor,
      borderBottomWidth: isExpanded ? '1q' : 0,
      transition: 'all .2s',
      my: isExpanded ? '3x' : 0,
      _firstOfType: {
        mt: 0,
      },
      _lastOfType: {
        mb: 0,
        borderBottomWidth: '1q',
      },
    };

    return {
      ...itemStyleProps,
      isExpanded,
      onToggle: handleToggle(item),
    };
  };
  const getAccordionToggleProps = item => {
    const toggleStyleProps = {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'flex-start',
      backgroundColor: '_overlay.thinner',
      color: 'text.primary',
      px: '4x',
      minHeight: '12x',
    };

    return {
      ...toggleStyleProps,
    };
  };

  return (
    <Accordion>
      {['item1', 'item2', 'item3'].map((item, index) => (
        <AccordionItem
          key={item}
          {...getAccordionItemProps(item)}
        >
          <AccordionToggle
            {...getAccordionToggleProps(item)}
          >
            {renderToggleIcon(item)}
            <Space width="2x" />
            <Text>
              Collapsible Item #{index + 1}
            </Text>
          </AccordionToggle>
          <AccordionContent>
            <SkeletonBlock px="4x" py="3x" />
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
};

export default App;
