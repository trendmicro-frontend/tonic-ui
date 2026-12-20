export const link = {
  enabled: {
    _dark: '{blue.300}',
    _light: '{blue.700}'
  },
  hovered: {
    _dark: '{blue.200}',
    _light: '{blue.650}'
  },
  active: {
    _dark: '{blue.400}',
    _light: '{blue.800}'
  },
  visited: {
    _dark: '{purple.500}',
    _light: '{purple.650}'
  },
  disabled: {
    _dark: '{text.disabled}',
    _light: '{text.disabled}'
  },
  fixed: {
    dark: {
      enabled: {
        _dark: '{link.enabled}',
        _light: '{blue.300}'
      },
      hovered: {
        _dark: '{link.hovered}',
        _light: '{blue.200}'
      },
      active: {
        _dark: '{link.active}',
        _light: '{blue.400}'
      },
      visited: {
        _dark: '{link.visited}',
        _light: '{purple.400}'
      },
      disabled: {
        _dark: '{text.fixed.dark.disabled}',
        _light: '{text.fixed.dark.disabled}'
      }
    },
    light: {
      enabled: {
        _dark: '{blue.700}',
        _light: '{link.enabled}'
      },
      hovered: {
        _dark: '{blue.650}',
        _light: '{link.hovered}'
      },
      active: {
        _dark: '{blue.800}',
        _light: '{link.active}'
      },
      visited: {
        _dark: '{purple.700}',
        _light: '{link.visited}'
      },
      disabled: {
        _dark: '{text.fixed.light.disabled}',
        _light: '{text.inverse.disabled}'
      }
    }
  },
  inverse: {
    enabled: {
      _dark: '{link.fixed.light.enabled}',
      _light: '{link.fixed.dark.enabled}'
    },
    hovered: {
      _dark: '{link.fixed.light.hovered}',
      _light: '{link.fixed.dark.hovered}'
    },
    active: {
      _dark: '{link.fixed.light.active}',
      _light: '{link.fixed.dark.active}'
    },
    visited: {
      _dark: '{link.fixed.dark.visited}',
      _light: '{link.fixed.dark.visited}'
    },
    disabled: {
      _dark: '{link.fixed.light.disabled}',
      _light: '{link.fixed.dark.disabled}'
    }
  }
};
