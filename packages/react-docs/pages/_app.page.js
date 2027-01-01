import createCache from '@emotion/cache';
import { CacheProvider } from '@emotion/react';
import { MDXProvider } from '@mdx-js/react';
import {
  Box,
  PortalManager,
  ToastManager,
  TonicProvider,
  colorStyle as defaultColorStyle,
  createTheme, // For theme customization (introduced in v2.5.0)
  useTheme,
} from '@tonic-ui/react';
import {
  useConst,
  useMediaQuery,
  useToggle,
} from '@tonic-ui/react-hooks';
import { ensureString } from 'ensure-type';
import NextApp from 'next/app';
import { useRouter } from 'next/router';
import { useCallback, useEffect, useRef, useState } from 'react';
import GlobalStyles from '../components/GlobalStyles';
import Header from '../components/Header';
import MDXComponents from '../components/MDXComponents';
import Main from '../components/Main';
import { SearchQueryProvider } from '../components/SearchQueryProvider';
import Sidebar from '../components/Sidebar';
import TableOfContents from '../components/TableOfContents';

const NONCE = ensureString(process.env.NONCE);

const EmotionCacheProvider = ({
  children,
  nonce,
}) => {
  const cache = createCache({
    key: 'tonic-css',
    nonce,
  });

  return (
    <CacheProvider value={cache}>
      {children}
    </CacheProvider>
  );
};

const ThemedApp = (props) => {
  const customTheme = useConst(() => createTheme({
    cssVariables: {
      rootSelector: ':root',
      prefix: 'tonic',
    },
    components: {
      // Set default props for specific components
      //
      // Example:
      // ```
      // 'ToastCloseButton': {
      //   defaultProps: {
      //     'aria-label': 'Close toast',
      //   },
      // },
      // ```
    },
  }));
  const [initialColorMode, setInitialColorMode] = useState(null);
  const router = useRouter();

  useEffect(() => {
    /**
     * <html style="color-scheme: light;">
     */
    const root = document.documentElement;
    const colorScheme = root.style.getPropertyValue('color-scheme');
    root.setAttribute('data-color-scheme', colorScheme);
    if ((colorScheme === 'dark' || colorScheme === 'light') && (initialColorMode !== colorScheme)) {
      setInitialColorMode(colorScheme);
    }
  }, []);

  if (!initialColorMode) {
    return null;
  }

  const Page = (router.pathname === '/') ? DefaultPage : DocsPage;

  return (
    <EmotionCacheProvider nonce={NONCE}>
      <TonicProvider
        key={initialColorMode} // Force re-render if color mode changes
        colorMode={{
          defaultValue: initialColorMode,
        }}
        colorStyle={{
          defaultValue: defaultColorStyle,
        }}
        theme={customTheme}
        useCSSBaseline
        useCSSVariables
      >
        <ToastManager
          slotProps={{
            transition: {
              sx: {
                '[data-toast-placement^="top"] > &:first-of-type': {
                  mt: '4x', // the space to the top edge of the screen
                },
                '[data-toast-placement^="bottom"] > &:last-of-type': {
                  mb: '4x', // the space to the bottom edge of the screen
                },
                '[data-toast-placement$="left"] > &': {
                  ml: '4x', // the space to the left edge of the screen
                },
                '[data-toast-placement$="right"] > &': {
                  mr: '4x', // the space to the right edge of the screen
                },
              },
            },
          }}
        >
          <SearchQueryProvider>
            <PortalManager>
              <GlobalStyles />
              <Box
                backgroundColor="background.low" // semantic token
                color="text.primary" // semantic token
              >
                <MDXProvider components={MDXComponents}>
                  <Page {...props} />
                </MDXProvider>
              </Box>
            </PortalManager>
          </SearchQueryProvider>
        </ToastManager>
      </TonicProvider>
    </EmotionCacheProvider>
  );
};

const App = (props) => {
  const { pathname } = useRouter();

  // Render the legacy redirect and its fallback link without waiting for the theme.
  if (pathname === '/getting-started/mcp') {
    return <NextApp {...props} />;
  }

  return <ThemedApp {...props} />;
};

const DefaultPage = (props) => {
  return (
    <NextApp {...props} />
  );
};

const DocsPage = (props) => {
  const [sidebarWidth, setSidebarWidth] = useState(240);
  const containerRef = useRef();
  const theme = useTheme();
  const isMediaQueryMatched = useMediaQuery(
    theme.breakpoints.gte('lg').replace(/^@media\s*/, ''),
  );
  const [isSidebarVisible, toggleSidebarVisible] = useToggle(isMediaQueryMatched ? true : false);
  const headerHeight = theme.get('size.12x');
  const handleDragResizableHandle = useCallback((e) => {
    const { left: parentLeft } = containerRef.current.getBoundingClientRect();
    const minWidth = 240;
    const maxWidth = 360;
    const canDrag = (e.clientX - parentLeft) >= minWidth && (e.clientX - parentLeft) <= maxWidth;
    if (canDrag) {
      const nextWidth = e.clientX - parentLeft;
      setSidebarWidth(nextWidth);
    }
  }, []);
  const handleCloseSidebar = () => {
    if (isSidebarVisible) {
      toggleSidebarVisible(false);
    }
  };
  const getResizableHandleStyleProps = () => {
    return {
      background: 'transparent',
      cursor: 'col-resize',
      position: 'absolute',
      top: 0,
      bottom: 0,
      right: 0,
      width: '2x',
    };
  };
  const getSidebarStyleProps = () => {
    return {
      flexShrink: 0,
      width: {
        _: isSidebarVisible ? sidebarWidth : 0,
        lg: sidebarWidth,
      },
      willChange: 'width',
      transition: {
        _: 'width .2s ease-in-out',
        lg: 'none',
      },
      overflowY: 'auto',
      overflowX: 'hidden',
      position: 'fixed',
      top: {
        _: 0,
        lg: headerHeight,
      },
      bottom: 0,
      left: 0,
      zIndex: 'fixed',
      whiteSpace: 'nowrap',
    };
  };
  const getMainStyleProps = () => {
    return {
      position: 'relative',
      ml: {
        _: 0,
        lg: sidebarWidth,
      },
      pt: headerHeight,
      minHeight: '100vh',
      width: {
        _: '100%',
        lg: `calc(100% - ${sidebarWidth}px)`,
      },
      willChange: 'width,margin',
      transition: {
        _: 'width .3s ease-in-out, margin .3s ease-in-out',
        lg: 'none',
      },
    };
  };

  // Hide the sidebar when the media query updates
  useEffect(() => {
    if (isSidebarVisible) {
      toggleSidebarVisible(false);
    }
  }, [isMediaQueryMatched]);

  return (
    <Box
      ref={containerRef}
      fontSize="md"
      lineHeight="md"
    >
      <Header
        onToggle={() => {
          toggleSidebarVisible();
        }}
      />
      <Sidebar
        onClick={handleCloseSidebar}
        onClose={handleCloseSidebar}
        {...getSidebarStyleProps()}
      >
        <Box
          draggable
          onDrag={handleDragResizableHandle}
          {...getResizableHandleStyleProps()}
        />
      </Sidebar>
      <Main
        onClick={handleCloseSidebar}
        sx={{
          '--docs-sidebar-width': `${sidebarWidth}px`,
        }}
        {...getMainStyleProps()}
      >
        <NextApp {...props} />
        <TableOfContents />
      </Main>
    </Box>
  );
};

export default App;
