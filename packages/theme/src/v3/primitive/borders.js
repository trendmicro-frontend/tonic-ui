const createBorders = () => ({
  1: { borderStyle: 'solid', borderWidth: 1 },
  1.5: { borderStyle: 'solid', borderWidth: 1.5 },
  2: { borderStyle: 'solid', borderWidth: 2 },
  3: { borderStyle: 'solid', borderWidth: 3 },
  4: { borderStyle: 'solid', borderWidth: 4 },
  5: { borderStyle: 'solid', borderWidth: 5 },
  6: { borderStyle: 'solid', borderWidth: 6 },
  7: { borderStyle: 'solid', borderWidth: 7 },
  8: { borderStyle: 'solid', borderWidth: 8 },
  9: { borderStyle: 'solid', borderWidth: 9 },
  10: { borderStyle: 'solid', borderWidth: 10 },
});

export const border = {
  rem: createBorders(),
  px: createBorders(),
};
