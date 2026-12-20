import {
  Box,
  useColorStyle,
} from '@tonic-ui/react';
import NextLink from 'next/link';
import { forwardRef } from 'react';

const NavLink = forwardRef((
  {
    href,
    isActive,
    ...rest
  },
  ref
) => {
  const [colorStyle] = useColorStyle();
  const color = colorStyle.color.secondary;
  const activeBackgroundColor = 'foreground.subtle.active';
  const activeColor = colorStyle.color.primary;
  const hoverBackgroundColor = 'foreground.subtle.hovered';
  const selectedBackgroundColor = 'overlay.thinner';
  const selectedColor = colorStyle.color.emphasis;

  return (
    <NextLink href={href} legacyBehavior passHref>
      <Box
        ref={ref}
        as="a"
        color={color}
        display="flex"
        px="4x"
        py="2x"
        fontSize="sm"
        textDecoration="none"
        aria-selected={!!isActive}
        _active={{
          backgroundColor: activeBackgroundColor,
          color: activeColor,
        }}
        _focusVisible={{
          outlineColor: 'border.interactive.primary.focused',
          outlineOffset: '-1h',
          outlineStyle: 'solid',
          outlineWidth: '1h',
        }}
        _hover={{
          backgroundColor: hoverBackgroundColor,
        }}
        _selected={{
          backgroundColor: selectedBackgroundColor,
          color: selectedColor,
        }}
        {...rest}
      />
    </NextLink>
  );
});

NavLink.displayName = 'NavLink';

export default NavLink;
