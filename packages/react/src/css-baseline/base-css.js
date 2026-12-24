import { css } from '@emotion/react';

const baseCSS = theme => {
  const baseFonts = theme?.fontFamily?.base;
  const monoFonts = theme?.fontFamily?.mono;

  return css`
    /**
     * Apply a natural box layout model to all elements, but allowing components to change.
     */
    html {
      box-sizing: border-box;
    }
    *, *:before, *:after {
      box-sizing: inherit;
    }

    ${baseFonts && css`
      html {
        font-family: ${baseFonts};
      }
    `}

    ${monoFonts && css`
      pre,
      code,
      kbd,
      samp {
        font-family: ${monoFonts};
      }
    `}
  `;
};

export default baseCSS;
