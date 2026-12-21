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
  const py = paddingYBySize[size];
  // Keep the full padding for resets and CSS keywords without a calculable width.
  const pb = borderWidth === 0 || borderWidth === '0' ? py : token.space(py).sub(token.borderWidth(borderWidth)).css() ?? py;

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
      const px = '3x';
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
          px,
          pt: py,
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
        px,
        pt: py,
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
    const px = '3x';
    const width = 150;

    if (variant === VARIANT_OUTLINE) {
      return {
        borderBottomStyle: 'solid',
        borderBottomWidth: borderWidth,
        borderBottomColor: borderColor,
        borderLeft: 1,
        borderLeftColor: borderColor,
        color,
        px,
        pt: py,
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
      px,
      pt: py,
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
  const backgroundColor = 'component.scrollbar.track.enabled';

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
