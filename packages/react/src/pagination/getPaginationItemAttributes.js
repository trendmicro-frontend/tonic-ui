import { dataAttr } from '@tonic-ui/utils';

const getAriaLabel = ({ type, page, selected }) => {
  if (type === 'page' && selected) {
    return `Page ${page}`;
  }
  if (type === 'page' || type === 'start-ellipsis' || type === 'end-ellipsis') {
    return `Go to page ${page}`;
  }
  return `Go to ${type} page`;
};

const getPaginationItemAttributes = (item, label) => ({
  'aria-current': item.selected ? 'page' : undefined,
  'aria-label': label ?? getAriaLabel(item),
  'data-selected': dataAttr(item.selected),
});

export default getPaginationItemAttributes;
