import {
  Box,
} from '@tonic-ui/react';
import { BLACK_PIECE, WHITE_PIECE } from './constants';

const Piece = ({ value }) => {
  const backgroundColorMap = {
    [BLACK_PIECE]: 'rgba(0, 0, 0, .92)',
    [WHITE_PIECE]: 'rgba(255, 255, 255, .92)',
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
