import { useOnceWhen } from '@tonic-ui/react-hooks';
import { isNullish, warnDeprecatedProps } from '@tonic-ui/utils';
import { composeSx } from '@tonic-ui/utils/internal';
import React, { forwardRef } from 'react';
import { Box } from '../box';
import { useDefaultProps } from '../default-props';
import {
  useBadgeStyle,
  useBadgeContentStyle,
  useBadgeContentPlacementStyle,
} from './styles';

/**
 * @typedef {Object} BadgeProps
 * @property {React.ReactNode} [badgeContent] - **Deprecated.** Use `content` instead.
 * @property {boolean} [isInvisible] - **Deprecated.** Set `content` to `null` or hide the dot with `sx`.
 * @property {React.ReactNode} [children] - The element the badge is attached to.
 * @property {React.ReactNode} [content] - The content shown inside a solid badge.
 * @property {'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'} [placement='top-right'] - The placement of the badge.
 * @property {'solid' | 'dot'} [variant='solid'] -
 */

/**
 * @type {ForwardRefComponent<'div', BadgeProps>}
 */
const Badge = forwardRef((inProps, ref) => {
  const {
    __sx: __sxProp,
    badgeContent, // deprecated
    children,
    content: contentProp = badgeContent,
    isInvisible, // deprecated
    placement = 'top-right', // One of: 'top-left', 'top-right', 'bottom-left', 'bottom-right'
    variant = 'solid',
    ...rest
  } = useDefaultProps({ props: inProps, name: 'Badge' });

  { // deprecation warning
    const prefix = `${Badge.displayName}:`;
    useOnceWhen(() => {
      warnDeprecatedProps('badgeContent', {
        prefix,
        alternative: 'content',
        willRemove: true,
      });
    }, badgeContent !== undefined);
    useOnceWhen(() => {
      warnDeprecatedProps('isInvisible', {
        prefix,
        message: "Set content to null for a solid badge or use sx={{ display: 'none' }} for a dot.",
        willRemove: true,
      });
    }, isInvisible !== undefined);
  }

  const content = variant === 'dot' ? null : contentProp;
  const hidden = isInvisible ?? (variant !== 'dot' && isNullish(content));
  const badgeStyle = useBadgeStyle();
  const badgeContentStyle = useBadgeContentStyle({ variant });
  const badgeContentPlacementStyle = useBadgeContentPlacementStyle({ placement });

  if (isNullish(children) && !hidden) {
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
      {!hidden && (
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

Badge.displayName = 'Badge';

export default Badge;
