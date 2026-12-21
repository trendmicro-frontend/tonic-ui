const createOutlines = () => ({
  1: { outlineStyle: 'solid', outlineWidth: '1q' },
  1.5: { outlineStyle: 'solid', outlineWidth: '1.5q' },
  2: { outlineStyle: 'solid', outlineWidth: '2q' },
  3: { outlineStyle: 'solid', outlineWidth: '3q' },
  4: { outlineStyle: 'solid', outlineWidth: '4q' },
  5: { outlineStyle: 'solid', outlineWidth: '5q' },
  6: { outlineStyle: 'solid', outlineWidth: '6q' },
  7: { outlineStyle: 'solid', outlineWidth: '7q' },
  8: { outlineStyle: 'solid', outlineWidth: '8q' },
  9: { outlineStyle: 'solid', outlineWidth: '9q' },
  10: { outlineStyle: 'solid', outlineWidth: '10q' },
});

export const outline = {
  rem: createOutlines(),
  px: createOutlines(),
};
