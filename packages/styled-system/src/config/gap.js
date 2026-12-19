import system from '../core/system';

const group = 'gap';
const config = {
  gap: {
    property: 'gap',
    scale: 'size',
  },
  columnGap: {
    property: 'columnGap',
    scale: 'size',
  },
  rowGap: {
    property: 'rowGap',
    scale: 'size',
  },
};

const gap = system(config, { group });

export default gap;
