import { Tag } from '@tonic-ui/react';
import { forwardRef } from 'react';

const FilterTag = forwardRef((
  {
    disabled,
    ...rest
  },
  ref,
) => {
  const styleProps = {
    borderRadius: '.75rem',
    cursor: 'pointer',
    _hover: {
      backgroundColor: 'foreground.secondary.hovered',
    },
    _disabled: {
      cursor: 'not-allowed',
      userSelect: 'none',
    },
  };

  return (
    <Tag
      ref={ref}
      disabled={disabled}
      isClosable
      tabIndex={disabled ? undefined : 0}
      sx={styleProps}
      {...rest}
    />
  );
});

FilterTag.displayName = 'FilterTag';

export default FilterTag;
