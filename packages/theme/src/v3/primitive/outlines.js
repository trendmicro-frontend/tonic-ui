const createOutlines = () => ({
  1: { outlineStyle: 'solid', outlineWidth: 1 },
  1.5: { outlineStyle: 'solid', outlineWidth: 1.5 },
  2: { outlineStyle: 'solid', outlineWidth: 2 },
  3: { outlineStyle: 'solid', outlineWidth: 3 },
  4: { outlineStyle: 'solid', outlineWidth: 4 },
  5: { outlineStyle: 'solid', outlineWidth: 5 },
  6: { outlineStyle: 'solid', outlineWidth: 6 },
  7: { outlineStyle: 'solid', outlineWidth: 7 },
  8: { outlineStyle: 'solid', outlineWidth: 8 },
  9: { outlineStyle: 'solid', outlineWidth: 9 },
  10: { outlineStyle: 'solid', outlineWidth: 10 },
});

export const outline = {
  rem: createOutlines(),
  px: createOutlines(),
};
