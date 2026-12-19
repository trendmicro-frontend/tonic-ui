import { Global, css } from '@emotion/react';
import {
  useColorMode,
  useTheme,
} from '@tonic-ui/react';

function GlobalStyles() {
  const [colorMode] = useColorMode();
  const theme = useTheme();

  const scrollbarTrackColor = colorMode === 'dark'
    ? '#424242'
    : '#c9c9c9';
  const scrollbarThumbColor = colorMode === 'dark'
    ? 'rgba(255, 255, 255, .28)'
    : 'rgba(0, 0, 0, .30)';
  const scrollbarThumbHoverColor = colorMode === 'dark'
    ? 'rgba(255, 255, 255, .47)'
    : 'rgba(0, 0, 0, .54)';

  return (
    <Global
      styles={css`
        :root, :host {
          color-scheme: ${colorMode};
        }
        #root {
          height: 100%;
        }
        :focus:not(:focus-visible) {
          outline: none;
        }
        body {
          font-size: ${theme.get('fontSize.sm')};
          line-height: ${theme.get('lineHeight.sm')};
        }

        ::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        ::-webkit-scrollbar-track {
          background-color: ${scrollbarTrackColor};
        }
        ::-webkit-scrollbar-track:hover {
          background-color: ${scrollbarTrackColor};
        }
        ::-webkit-scrollbar-thumb {
          background-color: ${scrollbarThumbColor};
        }
        ::-webkit-scrollbar-thumb:hover {
          background-color: ${scrollbarThumbHoverColor};
        }
      `}
    />
  );
}

export default GlobalStyles;
