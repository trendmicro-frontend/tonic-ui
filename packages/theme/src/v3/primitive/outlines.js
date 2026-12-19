const createOutlines = () => ({
  1: { outlineStyle: 'solid', outlineWidth: '1q' },
  2: { outlineStyle: 'solid', outlineWidth: '2q' },
  3: { outlineStyle: 'solid', outlineWidth: '3q' },
  4: { outlineStyle: 'solid', outlineWidth: '4q' },
  5: { outlineStyle: 'solid', outlineWidth: '5q' },
});

export const outlines = {
  rem: createOutlines(),
  px: createOutlines(),
};
