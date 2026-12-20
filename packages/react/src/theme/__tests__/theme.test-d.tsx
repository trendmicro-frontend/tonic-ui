import React from 'react';
import { theme, Box } from '@tonic-ui/react';

// theme is the default theme object
const defaultTheme = theme;

// Access theme scales
const color = theme.color;
const fontSize = theme.fontSize;
const space = theme.space;
const size = theme.size;
const border = theme.border;
const radius = theme.radius;
const shadow = theme.shadow;
const zIndex = theme.zIndex;
const lineHeight = theme.lineHeight;
const fontWeight = theme.fontWeight;
const fontFamily = theme.fontFamily;
const outline = theme.outline;

// Access CSS variable properties (from createTheme)
const prefix = theme.cssVariablePrefix;
const rootSelector = theme.rootSelector;
const cssVars = theme.cssVariables;

// Access nested color tokens
const textColor = theme.color.text;
const bgColor = theme.color.background;

// Assign theme values to Box
<Box
  color={theme.withColorMode('dark').color.text.primary}
  backgroundColor={theme.withColorMode('dark').color.background.low}
  fontSize={theme.fontSize.md}
  padding={theme.space['4x']}
  borderRadius={theme.radius.sm}
  fontWeight={theme.fontWeight.semibold}
  lineHeight={theme.lineHeight.normal}
  fontFamily={theme.fontFamily.base}
>
  Themed box
</Box>;
