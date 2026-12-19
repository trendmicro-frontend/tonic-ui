import system from '../core/system';

const group = 'interactivity';
const config = {
  appearance: true,
  caretColor: {
    property: 'caretColor',
    scale: 'color',
  },
  cursor: true,
  pointerEvents: true,
  resize: true,
  userSelect: true,
};

const interactivity = system(config, { group });

export default interactivity;
