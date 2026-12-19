const createBorders = () => ({
  1: { borderStyle: 'solid', borderWidth: '1q' },
  2: { borderStyle: 'solid', borderWidth: '2q' },
  3: { borderStyle: 'solid', borderWidth: '3q' },
  4: { borderStyle: 'solid', borderWidth: '4q' },
  5: { borderStyle: 'solid', borderWidth: '5q' },
});

export const borders = {
  rem: createBorders(),
  px: createBorders(),
};
