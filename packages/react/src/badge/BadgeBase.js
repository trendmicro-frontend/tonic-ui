import { isNullish } from '@tonic-ui/utils';
import { composeSx } from '@tonic-ui/utils/internal';
import React, { forwardRef } from 'react';
import { Box } from '../box';
import {
  useBadgeStyle,
  useBadgeContentStyle,
  useBadgeContentPlacementStyle,
} from './styles';

const BadgeBase = forwardRef(({
  __sx: __sxProp,
  children,
  content,
  invisible = false,
  placement = 'top-right',
  variant,
  ...rest
}, ref) => {
  const badgeStyle = useBadgeStyle();
  const badgeContentStyle = useBadgeContentStyle({ variant });
  const badgeContentPlacementStyle = useBadgeContentPlacementStyle({ placement });

  if (isNullish(children) && !invisible) {
    return (
      <Box
        ref={ref}
        {...rest}
        __sx={composeSx(badgeContentStyle, __sxProp)}
      >
        {content}
      </Box>
    );
  }

  return (
    <Box
      __sx={badgeStyle}
    >
      {children}
      {!invisible && (
        <Box
          ref={ref}
          {...rest}
          __sx={composeSx(badgeContentStyle, badgeContentPlacementStyle, __sxProp)}
        >
          {content}
        </Box>
      )}
    </Box>
  );
});

BadgeBase.displayName = 'BadgeBase';

export default BadgeBase;
