import {
  Box,
  Button,
  ButtonBase,
  Flex,
  Image,
  Link,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  MenuDivider,
  SearchInput,
  Space,
  Tag,
  Text,
  useColorMode,
  usePortalManager,
  useTheme,
} from '@tonic-ui/react';
import { useMediaQuery } from '@tonic-ui/react-hooks';
import {
  MenuIcon,
  MoonIcon,
  SunIcon,
} from '@tonic-ui/react-icons';
import { ensureString } from 'ensure-type';
import NextLink from 'next/link';
import { forwardRef, useCallback, useEffect } from 'react';
import useTrack from '../hooks/useTrack';
import CodeSandboxIcon from '../icons/CodeSandboxIcon';
import GitHubIcon from '../icons/GitHubIcon';
import { open as openInCodeSandbox } from '../sandbox/codesandbox';
import persistColorMode from '../utils/persist-color-mode';
import SearchModal from './SearchModal';
import { useSearchQuery } from './SearchQueryProvider';

const BASE_PATH = ensureString(process.env.TONIC_UI_REACT_DOCS_BASE_PATH);

const GITHUB_REPO_URL = 'https://github.com/trendmicro-frontend/tonic-ui';

const TONIC_UI_REACT_DOCS_URL = ensureString(process.env.TONIC_UI_REACT_DOCS_URL);

// The TONIC_UI_REACT_DOCS_VERSION environment variable might be one of: latest, pr-<number>, or version (e.g. 0.1.0) for a tag release
const TONIC_UI_REACT_DOCS_VERSION = ensureString(process.env.TONIC_UI_REACT_DOCS_VERSION);

// Available version labels from environment (e.g., "v3 v4")
const TONIC_UI_VERSION_LABELS = ensureString(process.env.TONIC_UI_VERSION_LABELS);

// Space-separated version labels flagged as prerelease in tonic-ui-version.config.js
const TONIC_UI_PRERELEASE_LABELS = ensureString(process.env.TONIC_UI_PRERELEASE_LABELS).split(/\s+/).filter(Boolean);

// Build version map from labels
const versionMap = Object.fromEntries(
  ensureString(TONIC_UI_VERSION_LABELS).split(/\s+/).map(versionLabel => [
    versionLabel,
    {
      label: versionLabel,
      url: `${TONIC_UI_REACT_DOCS_URL}/${versionLabel}/getting-started`,
    },
  ])
);

const Header = forwardRef((
  {
    onToggle,
    onColorModeChange,
    ...rest
  },
  ref,
) => {
  const [colorMode, toggleColorMode] = useColorMode();
  const portal = usePortalManager();
  const track = useTrack();
  const { query: activeSearchQuery, setQuery: setSearchQuery } = useSearchQuery();
  const theme = useTheme();
  // The narrow layout only has room for the search icon.
  const isSearchCompact = useMediaQuery(theme.breakpoints.lt('md').replace(/^@media\s*/, ''));

  const version = (() => {
    if (TONIC_UI_REACT_DOCS_VERSION) {
      return TONIC_UI_REACT_DOCS_VERSION;
    }
    if (process.env.NODE_ENV === 'development') {
      return 'local build';
    }
    return '';
  })();

  const isPrerelease = TONIC_UI_PRERELEASE_LABELS.includes(version);

  const openSearchModal = useCallback(() => {
    portal((close) => {
      const onClose = () => {
        track('InstantSearch', 'close_instant_search_modal');

        // close the modal
        close();
      };

      return (
        <SearchModal onClose={onClose} />
      );
    });
  }, [portal, track]);

  const handleClickOpenInCodeSandbox = () => {
    openInCodeSandbox({
      title: 'Tonic UI',
    });
  };

  useEffect(() => {
    persistColorMode(colorMode);
  }, [colorMode]);

  const logo = {
    light: 'tonic-logo-light.svg',
    dark: 'tonic-logo-dark.svg',
  }[colorMode];

  return (
    <Box
      as="header"
      ref={ref}
      position="fixed"
      top={0}
      zIndex="fixed"
      height="12x"
      width="100%"
      backdropFilter="blur(20px)"
      backgroundColor="background.high"
      borderBottomStyle="solid"
      borderBottomWidth="1q"
      borderBottomColor="border.subtle"
      boxShadow="down.medium"
      {...rest}
    >
      <Box
        display="flex"
        position="relative"
        height="100%"
        alignItems="center"
        justifyContent="space-between"
      >
        <Box>
          <Box
            display={{
              _: 'block',
              lg: 'none',
            }}
          >
            <Box
              display="flex"
              flex="auto"
              mx="4x"
            >
              <Button variant="secondary" onClick={onToggle}>
                <MenuIcon />
              </Button>
            </Box>
          </Box>
          <Box
            display={{
              _: 'none',
              lg: 'block',
            }}
          >
            <NextLink href="/" legacyBehavior passHref>
              { }
              <Link
                data-track="Header|click_landing_page"
                color="text.primary"
                fontSize="xl"
                lineHeight="lg"
                outline="none"
                px="4x"
                py="2x"
                textDecoration="none"
                _active={{
                  color: 'text.accent',
                }}
                _hover={{
                  color: 'text.accent',
                }}
                _visited={{
                  color: 'text.primary',
                }}
              >
                <Flex alignItems="center" columnGap="2x">
                  <Image
                    alt=""
                    src={`${BASE_PATH}/images/${logo}`}
                    height="8x"
                  />
                  <Text>Tonic UI</Text>
                  {isPrerelease ? (
                    <Tag
                      variant="outline"
                      size="sm"
                      borderColor="minorWarning.border"
                      color="minorWarning.icon"
                    >
                      Prerelease
                    </Tag>
                  ) : (
                    <sup>{TONIC_UI_REACT_DOCS_VERSION}</sup>
                  )}
                </Flex>
              </Link>
            </NextLink>
          </Box>
        </Box>
        <Box
          display="flex"
          flex="none"
          width="auto"
          alignItems="center"
          columnGap="4x"
          px="4x"
        >
          <Box
            flex="none"
            width={{
              _: 56,
              sm: activeSearchQuery ? 96 : 56,
              md: 200,
              xl: 240,
            }}
          >
            <SearchInput
              data-track="Search|open_search_modal"
              placeholder={isSearchCompact ? '' : 'Search...'}
              size="md"
              slotProps={{ input: { minWidth: 0 } }}
              startAdornment={isSearchCompact && activeSearchQuery ? null : undefined}
              value={activeSearchQuery}
              onChange={(event) => {
                setSearchQuery(event.target.value);
              }}
              onClearInput={() => {
                setSearchQuery('');
              }}
              onClick={(event) => {
                // The built-in clear button handles its own click; it must not
                // open the dialog. The input stays editable so `isClearable`
                // can render that button.
                if (event.target.closest('button')) {
                  return;
                }

                openSearchModal();
              }}
            />
          </Box>
          <Box
            display="flex"
            flex="none"
          >
            <Menu
              onOpen={() => {
                track('Header', 'open_version_menu');
              }}
              onClose={() => {
                track('Header', 'close_version_menu');
              }}
            >
              <MenuButton
                variant="secondary"
                minWidth={100}
              >
                {versionMap[version]?.label ?? version}
              </MenuButton>
              <MenuList>
                {Object.entries(versionMap).map(([key, value]) => (
                  <MenuItem
                    data-track={`Header|click_version_menu_item|${value?.label}`}
                    key={key}
                    as="a"
                    href={value?.url}
                    whiteSpace="nowrap"
                  >
                    <Flex alignItems="center" columnGap="2x">
                      <Text>{value?.label}</Text>
                      {TONIC_UI_PRERELEASE_LABELS.includes(key) && (
                        <Tag
                          variant="outline"
                          size="sm"
                          borderColor="minorWarning.border"
                          color="minorWarning.icon"
                        >
                          Prerelease
                        </Tag>
                      )}
                      {(key === version) && (
                        <>
                          <Space width="2x" />✓
                        </>
                      )}
                    </Flex>
                  </MenuItem>
                ))}
                <MenuDivider />
                <MenuItem
                  data-track="Header|click_version_menu_item|View all versions"
                  as="a"
                  href={`${BASE_PATH}/getting-started/versions`}
                  whiteSpace="nowrap"
                >
                  View all versions
                </MenuItem>
              </MenuList>
            </Menu>
          </Box>
          <ButtonBase
            data-track="Header|click_codesandbox"
            onClick={() => handleClickOpenInCodeSandbox()}
            title="Open in CodeSandbox"
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'text.secondary',
              width: '8x',
              height: '8x',
              _hover: {
                color: 'text.primary',
                cursor: 'pointer',
              },
              _focusVisible: {
                outlineColor: '_component.keyboardFocused.outerFocusRing',
                outlineStyle: 'solid',
                outlineWidth: '1h',
              },
            }}
          >
            <CodeSandboxIcon size="6x" />
          </ButtonBase>
          <ButtonBase
            data-track={`Header|click_toggle_color_mode|${colorMode === 'light' ? 'dark' : 'light'}`}
            onClick={() => toggleColorMode()}
            title="Toggle color mode"
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'text.secondary',
              width: '8x',
              height: '8x',
              _hover: {
                color: 'text.primary',
                cursor: 'pointer',
              },
              _focusVisible: {
                outlineColor: '_component.keyboardFocused.outerFocusRing',
                outlineStyle: 'solid',
                outlineWidth: '1h',
              },
            }}
          >
            {colorMode === 'light' && (
              <MoonIcon size="6x" />
            )}
            {colorMode === 'dark' && (
              <SunIcon size="6x" />
            )}
          </ButtonBase>
          <ButtonBase
            data-track={`Header|click_github_repo_url|${GITHUB_REPO_URL}`}
            onClick={() => window.open(GITHUB_REPO_URL, '_blank')}
            title="GitHub repository"
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'text.secondary',
              width: '8x',
              height: '8x',
              _hover: {
                color: 'text.primary',
                cursor: 'pointer',
              },
              _focusVisible: {
                outlineColor: '_component.keyboardFocused.outerFocusRing',
                outlineStyle: 'solid',
                outlineWidth: '1h',
              },
            }}
          >
            <GitHubIcon size="6x" />
          </ButtonBase>
        </Box>
      </Box>
    </Box>
  );
});

Header.displayName = 'Header';

export default Header;
