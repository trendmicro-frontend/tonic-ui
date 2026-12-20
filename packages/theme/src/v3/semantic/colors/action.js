export const action = {
  enabled: {
    _dark: 'color-mix(in srgb, {color.gray.1000} 0%, transparent)',
    _light: 'color-mix(in srgb, {color.gray.100} 0%, transparent)'
  },
  hovered: {
    _dark: 'color-mix(in srgb, {color.gray.100} 8%, transparent)',
    _light: 'color-mix(in srgb, {color.gray.600} 8%, transparent)'
  },
  active: {
    _dark: 'color-mix(in srgb, {color.gray.100} 4%, transparent)',
    _light: 'color-mix(in srgb, {color.gray.600} 12%, transparent)'
  },
  selected: {
    _dark: 'color-mix(in srgb, {color.blue.500} 12%, transparent)',
    _light: 'color-mix(in srgb, {color.blue.600} 8%, transparent)'
  },
  selectedHovered: {
    _dark: 'color-mix(in srgb, {color.blue.500} 20%, transparent)',
    _light: 'color-mix(in srgb, {color.blue.650} 16%, transparent)'
  },
  disabled: {
    _dark: 'color-mix(in srgb, {color.gray.1000} 0%, transparent)',
    _light: 'color-mix(in srgb, {color.gray.100} 0%, transparent)'
  },
  dragged: {
    _dark: 'color-mix(in srgb, {color.blue.600} 16%, transparent)',
    _light: 'color-mix(in srgb, {color.blue.600} 12%, transparent)'
  },
  current: {
    _dark: 'color-mix(in srgb, {color.gray.100} 12%, transparent)',
    _light: 'color-mix(in srgb, {color.gray.600} 12%, transparent)'
  },
  fixed: {
    dark: {
      enabled: {
        _dark: '{action.enabled}',
        _light: 'color-mix(in srgb, {color.gray.1000} 0%, transparent)'
      },
      hovered: {
        _dark: '{action.hovered}',
        _light: 'color-mix(in srgb, {color.gray.100} 8%, transparent)'
      },
      active: {
        _dark: '{action.active}',
        _light: 'color-mix(in srgb, {color.gray.100} 4%, transparent)'
      },
      disabled: {
        _dark: '{action.disabled}',
        _light: 'color-mix(in srgb, {color.gray.1000} 0%, transparent)'
      },
      selected: {
        _dark: '{action.selected}',
        _light: 'color-mix(in srgb, {color.blue.800} 32%, transparent)'
      },
      selectedHovered: {
        _dark: '{action.selectedHovered}',
        _light: 'color-mix(in srgb, {color.blue.500} 16%, transparent)'
      },
      current: {
        _dark: '{action.current}',
        _light: 'color-mix(in srgb, {color.gray.100} 8%, transparent)'
      },
      dragged: {
        _dark: '{action.dragged}',
        _light: 'color-mix(in srgb, {color.blue.600} 16%, transparent)'
      }
    },
    light: {
      enabled: {
        _dark: 'color-mix(in srgb, {color.gray.100} 0%, transparent)',
        _light: '{action.enabled}'
      },
      hovered: {
        _dark: 'color-mix(in srgb, {color.gray.600} 8%, transparent)',
        _light: '{action.hovered}'
      },
      active: {
        _dark: 'color-mix(in srgb, {color.gray.600} 12%, transparent)',
        _light: '{action.active}'
      },
      disabled: {
        _dark: 'color-mix(in srgb, {color.gray.100} 0%, transparent)',
        _light: '{action.disabled}'
      },
      selected: {
        _dark: 'color-mix(in srgb, {color.blue.500} 12%, transparent)',
        _light: '{action.selected}'
      },
      selectedHovered: {
        _dark: 'color-mix(in srgb, {color.blue.500} 20%, transparent)',
        _light: '{action.selectedHovered}'
      },
      current: {
        _dark: 'color-mix(in srgb, {color.gray.600} 12%, transparent)',
        _light: '{action.current}'
      },
      dragged: {
        _dark: 'color-mix(in srgb, {color.blue.600} 12%, transparent)',
        _light: '{action.dragged}'
      }
    }
  },
  inverse: {
    enabled: {
      _dark: '{action.fixed.light.enabled}',
      _light: '{action.fixed.dark.enabled}'
    },
    hovered: {
      _dark: '{action.fixed.light.hovered}',
      _light: '{action.fixed.dark.hovered}'
    },
    active: {
      _dark: '{action.fixed.light.active}',
      _light: '{action.fixed.dark.active}'
    },
    disabled: {
      _dark: '{action.fixed.light.disabled}',
      _light: '{action.fixed.dark.disabled}'
    },
    selected: {
      _dark: '{action.fixed.light.selected}',
      _light: '{action.fixed.dark.selected}'
    },
    selectedHovered: {
      _dark: '{action.fixed.light.selectedHovered}',
      _light: '{action.fixed.dark.selectedHovered}'
    },
    current: {
      _dark: '{action.fixed.light.current}',
      _light: '{action.fixed.dark.current}'
    },
    dragged: {
      _dark: '{action.fixed.light.dragged}',
      _light: '{action.fixed.dark.dragged}'
    }
  }
};
