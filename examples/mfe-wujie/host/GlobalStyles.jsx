import { Global, css } from '@emotion/react';
import {
  useColorMode,
  useTheme,
} from '@tonic-ui/react';

function GlobalStyles() {
  const [colorMode] = useColorMode();
  const theme = useTheme();

  const scrollbarTrackColor = theme.get('color._component.scrollbar.track.enabled');
  const scrollbarTrackHoverColor = theme.get('color._component.scrollbar.track.hovered');
  const scrollbarThumbColor = theme.get('color._component.scrollbar.thumb.enabled');
  const scrollbarThumbHoverColor = theme.get('color._component.scrollbar.thumb.hovered');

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
          background-color: ${scrollbarTrackHoverColor};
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
