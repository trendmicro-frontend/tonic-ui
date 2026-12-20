import { ButtonBase } from '@tonic-ui/react';
import { forwardRef } from 'react';

const IconButton = forwardRef((props, ref) => {
  return (
    <ButtonBase
      ref={ref}
      borderStyle="solid"
      borderWidth="1q"
      borderColor="transparent"
      color="text.secondary"
      height="8x"
      width="8x"
      _hover={{
        color: 'text.primary',
      }}
      _focusVisible={{
        outlineColor: 'border.interactive.primary.focused',
        outlineOffset: '-1h',
        outlineStyle: 'solid',
        outlineWidth: '1h',
      }}
      {...props}
    />
  );
});

IconButton.displayName = 'IconButton';

export default IconButton;
