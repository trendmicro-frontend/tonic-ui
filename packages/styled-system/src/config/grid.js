import system from '../core/system';

const group = 'grid';
const config = {
  gridArea: true,
  gridAutoColumns: true,
  gridAutoFlow: true,
  gridAutoRows: true,
  gridColumn: true,
  gridColumnEnd: true,
  gridColumnStart: true,
  gridRow: true,
  gridRowEnd: true,
  gridRowStart: true,
  gridTemplate: true,
  gridTemplateAreas: true,
  gridTemplateColumns: true,
  gridTemplateRows: true,

  // Legacy CSS aliases. Keep them in the same cascade group as the modern gap props.
  gridGap: {
    group: 'gap',
    property: 'gridGap',
    scale: 'size',
  },
  gridColumnGap: {
    group: 'gap',
    property: 'gridColumnGap',
    scale: 'size',
  },
  gridRowGap: {
    group: 'gap',
    property: 'gridRowGap',
    scale: 'size',
  },
};

const grid = system(config, { group });

export default grid;
