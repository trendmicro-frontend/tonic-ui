import { Box } from '@tonic-ui/react';

const BorderedBox = (props) => {
  const styleProps = {
    borderStyle: 'solid',
    borderWidth: '1q',
    borderColor: 'border.subtle',
  };

  return (
    <Box
      {...styleProps}
      {...props}
    />
  );
};

export default BorderedBox;
