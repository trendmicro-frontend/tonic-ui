export const border = {
  accent: {
    _dark: '{gray.100}',
    _light: '{gray.1000}'
  },
  primary: {
    _dark: '{gray.400}',
    _light: '{gray.700}'
  },
  secondary: {
    _dark: '{gray.700}',
    _light: '{gray.400}'
  },
  tertiary: {
    _dark: '{gray.800}',
    _light: '{gray.250}'
  },
  subtle: {
    _dark: 'color-mix(in srgb, {color.gray.100} 12%, transparent)',
    _light: 'color-mix(in srgb, {color.gray.1000} 12%, transparent)'
  },
  fixed: {
    dark: {
      accent: {
        _dark: '{border.accent}',
        _light: '{gray.100}'
      },
      primary: {
        _dark: '{border.primary}',
        _light: '{gray.400}'
      },
      secondary: {
        _dark: '{border.secondary}',
        _light: '{gray.700}'
      },
      tertiary: {
        _dark: '{border.tertiary}',
        _light: '{gray.800}'
      },
      subtle: {
        _dark: '{border.subtle}',
        _light: 'color-mix(in srgb, {color.gray.100} 12%, transparent)'
      }
    },
    light: {
      accent: {
        _dark: '{gray.1000}',
        _light: '{border.accent}'
      },
      primary: {
        _dark: '{gray.700}',
        _light: '{border.primary}'
      },
      secondary: {
        _dark: '{gray.400}',
        _light: '{border.secondary}'
      },
      tertiary: {
        _dark: '{gray.250}',
        _light: '{border.tertiary}'
      },
      subtle: {
        _dark: 'color-mix(in srgb, {color.gray.1000} 12%, transparent)',
        _light: '{border.subtle}'
      }
    }
  },
  inverse: {
    accent: {
      _dark: '{border.fixed.light.accent}',
      _light: '{border.fixed.dark.accent}'
    },
    primary: {
      _dark: '{border.fixed.light.primary}',
      _light: '{border.fixed.dark.primary}'
    },
    secondary: {
      _dark: '{border.fixed.light.secondary}',
      _light: '{border.fixed.dark.secondary}'
    },
    tertiary: {
      _dark: '{border.fixed.light.tertiary}',
      _light: '{border.fixed.dark.tertiary}'
    },
    subtle: {
      _dark: '{border.fixed.light.subtle}',
      _light: '{border.fixed.dark.subtle}'
    }
  },
  interactive: {
    primary: {
      enabled: {
        _dark: '{gray.600}',
        _light: '{gray.400}'
      },
      hovered: {
        _dark: '{blue.500}',
        _light: '{blue.500}'
      },
      active: {
        _dark: '{blue.600}',
        _light: '{blue.600}'
      },
      focused: {
        _dark: '{blue.600}',
        _light: '{blue.600}'
      },
      selected: {
        _dark: '{foreground.primaryVariant.selected}',
        _light: '{foreground.primaryVariant.selected}'
      },
      selectedHovered: {
        _dark: '{foreground.primaryVariant.selectedHovered}',
        _light: '{foreground.primaryVariant.selectedHovered}'
      },
      selectedDisabled: {
        _dark: '{foreground.primaryVariant.selectedDisabled}',
        _light: '{foreground.primaryVariant.selectedDisabled}'
      },
      disabled: {
        _dark: '{foreground.primary.disabled}',
        _light: '{foreground.primary.disabled}'
      }
    },
    negative: {
      enabled: {
        _dark: '{foreground.negative.enabled}',
        _light: '{foreground.negative.enabled}'
      },
      hovered: {
        _dark: '{foreground.negative.hovered}',
        _light: '{foreground.negative.hovered}'
      },
      active: {
        _dark: '{foreground.negative.active}',
        _light: '{foreground.negative.active}'
      },
      disabled: {
        _dark: '{foreground.negative.disabled}',
        _light: '{foreground.negative.disabled}'
      }
    },
    promotion: {
      enabled: {
        _dark: '{foreground.promotion.enabled}',
        _light: '{foreground.promotion.enabled}'
      },
      hovered: {
        _dark: '{foreground.promotion.hovered}',
        _light: '{foreground.promotion.hovered}'
      },
      active: {
        _dark: '{foreground.promotion.active}',
        _light: '{foreground.promotion.active}'
      },
      disabled: {
        _dark: '{foreground.promotion.disabled}',
        _light: '{foreground.promotion.disabled}'
      }
    }
  }
};
