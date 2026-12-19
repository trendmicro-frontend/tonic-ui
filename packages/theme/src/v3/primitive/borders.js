const createBorders = (halfPixel) => ({
  '0.5': { borderStyle: 'solid', borderWidth: halfPixel },
  1: { borderStyle: 'solid', borderWidth: '1q' },
  2: { borderStyle: 'solid', borderWidth: '2q' },
  3: { borderStyle: 'solid', borderWidth: '3q' },
  4: { borderStyle: 'solid', borderWidth: '4q' },
  5: { borderStyle: 'solid', borderWidth: '5q' },
  6: { borderStyle: 'solid', borderWidth: '6q' },
  7: { borderStyle: 'solid', borderWidth: '7q' },
  8: { borderStyle: 'solid', borderWidth: '8q' },
  9: { borderStyle: 'solid', borderWidth: '9q' },
  10: { borderStyle: 'solid', borderWidth: '10q' },
});

export const borders = {
  rem: createBorders('0.0313rem'),
  px: createBorders('0.5px'),
};
