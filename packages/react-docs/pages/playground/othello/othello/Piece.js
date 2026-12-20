import {
  Box,
} from '@tonic-ui/react';
import { BLACK_PIECE, WHITE_PIECE } from './constants';

const Piece = ({ value }) => {
  const backgroundColorMap = {
    [BLACK_PIECE]: 'black.600',
    [WHITE_PIECE]: 'white.100',
  };

  return (
    <Box
      sx={{
        borderRadius: '50%',
        backgroundColor: backgroundColorMap[value],
        height: '100%',
        width: '100%',
      }}
    />
  );
};

export default Piece;
