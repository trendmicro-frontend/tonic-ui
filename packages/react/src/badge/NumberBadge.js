import { isNullish } from '@tonic-ui/utils';
import React, { forwardRef } from 'react';
import { useDefaultProps } from '../default-props';
import BadgeBase from './BadgeBase';

/**
 * @typedef {Object} NumberBadgeProps
 * @property {React.ReactNode} [children] - The anchor. Omit it to display the badge on its own.
 * @property {number | string} [label] - Count or formatted value. Omit it to hide the count.
 * @property {'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'} [placement='top-right'] - The corner of the anchor.
 */

/**
 * @type {ForwardRefComponent<'div', NumberBadgeProps, HTMLDivElement>}
 */
const NumberBadge = forwardRef((inProps, ref) => {
  const { children, label, ...rest } = useDefaultProps({ props: inProps, name: 'NumberBadge' });

  const invisible = isNullish(label);
  if (invisible && isNullish(children)) {
    return null;
  }

  return (
    <BadgeBase ref={ref} {...rest} variant="solid" content={label} invisible={invisible}>
      {children}
    </BadgeBase>
  );
});

NumberBadge.displayName = 'NumberBadge';

export default NumberBadge;
