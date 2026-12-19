import { ButtonBase, Flex, Text } from '@tonic-ui/react';
import { SearchOIcon } from '@tonic-ui/react-icons';
import { forwardRef } from 'react';

const SearchButton = forwardRef(({ children, ...rest }, ref) => {
  return (
    <ButtonBase
      ref={ref}
      aria-label="Search"
      display="flex"
      alignItems="center"
      justifyContent="space-between"
      borderStyle="solid"
      borderWidth="1q"
      borderColor="border._primary.enabled"
      borderRadius="sm"
      _focus={{
        borderColor: 'border._primary.focused',
      }}
      _hover={{
        borderColor: 'border._primary.hovered',
      }}
      fontSize="sm"
      lineHeight="sm"
      px="3x"
      height="8x"
      minWidth={{
        _: 34,
        md: 200,
      }}
      transition="min-width 0.2s"
      {...rest}
    >
      <Flex alignItems="center" columnGap="2x">
        <SearchOIcon />
        <Text
          display={{
            _: 'none',
            md: 'block',
          }}
          color="text.tertiary"
        >
          {children}
        </Text>
      </Flex>
    </ButtonBase>
  );
});

SearchButton.displayName = 'SearchButton';

export default SearchButton;
