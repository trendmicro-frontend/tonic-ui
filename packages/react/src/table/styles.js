import { useTheme } from '../theme';
import { GROUP_VARIANT_HEADER, LAYOUT_TABLE, SIZE_MEDIUM, VARIANT_OUTLINE } from './constants';

const paddingYBySize = { sm: '1x', md: '2x', lg: '3x' };

const useTableStyle = ({ layout, variant }) => {
  const layoutStyle = (() => {
    if (layout === LAYOUT_TABLE) {
      return {
        borderCollapse: 'collapse',
        borderSpacing: 0,
        display: 'table',
      };
    }

    return {
      display: 'inline-flex',
      flexDirection: 'column',
    };
  })();

  const variantStyle = (() => {
    if (variant === VARIANT_OUTLINE) {
      const borderColor = 'border.tertiary';
      return {
        border: 1,
        borderColor,
      };
    }

    return {};
  })();

  return {
    ...layoutStyle,
    ...variantStyle,
  };
};

const useTableHeaderStyle = ({ layout }) => {
  const layoutStyle = (() => {
    if (layout === LAYOUT_TABLE) {
      return {
        display: 'table-header-group',
      };
    }

    return {
      flex: 'none',
    };
  })();

  return {
    ...layoutStyle,
  };
};

const useTableBodyStyle = ({ layout }) => {
  const layoutStyle = (() => {
    if (layout === LAYOUT_TABLE) {
      return {
        display: 'table-row-group',
      };
    }

    return {};
  })();

  return {
    ...layoutStyle,
  };
};

const useTableFooterStyle = ({ layout }) => {
  const layoutStyle = (() => {
    if (layout === LAYOUT_TABLE) {
      return {
        display: 'table-footer-group',
      };
    }

    return {
      flex: 'none',
    };
  })();

  return {
    ...layoutStyle,
  };
};

const useTableRowStyle = ({ groupVariant, layout, role, variant }) => {
  // HEADER | BODY | FOOTER
  const layoutStyle = (() => {
    if (layout === LAYOUT_TABLE) {
      return {
        display: 'table-row',
      };
    }

    return {
      display: 'flex',
      width: 'fit-content',
    };
  })();

  return {
    ...layoutStyle,
  };
};

const useTableCellStyle = ({ groupVariant, layout, size = SIZE_MEDIUM, variant, borderBottomWidth }) => {
  const { token } = useTheme();
  const isHeader = groupVariant === GROUP_VARIANT_HEADER;
  const borderWidth = borderBottomWidth ?? (isHeader ? '2q' : '1q');
  const paddingY = paddingYBySize[size];
  // token.size(key, defaultValue) takes the same prop twice:
  //   key (first argument): look up borderWidth in theme.sizes.
  //   defaultValue (second argument): use borderWidth as a literal if the key is missing.
  // With the default rem theme and CSS variables off:
  //   <TableCell borderBottomWidth="1q" />  → token.size('1q', '1q').css()   → '.0625rem' (sizes['1q'])
  //   <TableCell borderBottomWidth="1px" /> → token.size('1px', '1px').css() → '1px' (no sizes['1px'])
  // Default md cells at a 16px root font size:
  // Body:   '2x' - '1q' = 8px - 1px = 7px
  // Header: '2x' - '2q' = 8px - 2px = 6px
  // A width of 0 or a keyword such as 'thin' keeps the full 8px.
  const pb = borderWidth === 0 ? paddingY : token.space(paddingY).sub(token.size(borderWidth, borderWidth)).css() ?? paddingY;

  // HEADER
  if (isHeader) {
    const layoutStyle = (() => {
      if (layout === LAYOUT_TABLE) {
        return {
          display: 'table-cell',
          textAlign: 'start', // override the default center alignment
        };
      }

      return {};
    })();
    const variantStyle = (() => {
      const borderColor = 'border.tertiary';
      const color = 'text.secondary';
      const paddingX = '3x';
      const width = 150;

      if (variant === VARIANT_OUTLINE) {
        return {
          borderBottomStyle: 'solid',
          borderBottomWidth: borderWidth,
          borderBottomColor: borderColor,
          borderLeft: 1,
          borderLeftColor: borderColor,
          color,
          fontWeight: 'semibold',
          px: paddingX,
          pt: paddingY,
          pb,
          width,
          _firstChild: {
            borderLeft: 0,
          },
        };
      }

      return {
        borderBottomStyle: 'solid',
        borderBottomWidth: borderWidth,
        borderBottomColor: borderColor,
        color,
        fontWeight: 'semibold',
        px: paddingX,
        pt: paddingY,
        pb,
        width,
      };
    })();

    return {
      ...layoutStyle,
      ...variantStyle,
    };
  }

  // BODY | FOOTER
  const layoutStyle = (() => {
    if (layout === LAYOUT_TABLE) {
      return {
        display: 'table-cell',
      };
    }

    return {};
  })();
  const variantStyle = (() => {
    const borderColor = 'border.tertiary';
    const color = 'text.primary';
    const paddingX = '3x';
    const width = 150;

    if (variant === VARIANT_OUTLINE) {
      return {
        borderBottomStyle: 'solid',
        borderBottomWidth: borderWidth,
        borderBottomColor: borderColor,
        borderLeft: 1,
        borderLeftColor: borderColor,
        color,
        px: paddingX,
        pt: paddingY,
        pb,
        width,
        _firstChild: {
          borderLeft: 0,
        },
      };
    }

    return {
      borderBottomStyle: 'solid',
      borderBottomWidth: borderWidth,
      borderBottomColor: borderColor,
      color,
      px: paddingX,
      pt: paddingY,
      pb,
      width,
    };
  })();

  return {
    ...layoutStyle,
    ...variantStyle,
  };
};

const useTableScrollbarTrackStyle = () => {
  const backgroundColor = '_component.scrollbar.track.enabled';

  return {
    backgroundColor,
  };
};

export {
  useTableStyle,
  useTableHeaderStyle,
  useTableBodyStyle,
  useTableFooterStyle,
  useTableRowStyle,
  useTableCellStyle,
  useTableScrollbarTrackStyle,
};
