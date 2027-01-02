import React, { forwardRef } from 'react';
import { useDefaultProps } from '../default-props';
import BadgeBase from './BadgeBase';

/**
 * @typedef {Object} DotBadgeProps
 * @property {React.ReactNode} [children] - The anchor. Omit it to display the badge on its own.
 * @property {'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'} [placement='top-right'] - The corner of the anchor.
 */

/**
 * @type {ForwardRefComponent<'div', DotBadgeProps, HTMLDivElement>}
 */
const DotBadge = forwardRef((inProps, ref) => {
  const props = useDefaultProps({ props: inProps, name: 'DotBadge' });

  return <BadgeBase ref={ref} {...props} variant="dot" />;
});

DotBadge.displayName = 'DotBadge';

export default DotBadge;
