export const overlay = {
  thinnest: {
    _dark: 'color-mix(in srgb, {color.gray.100} 4%, transparent)',
    _light: 'color-mix(in srgb, {color.gray.1000} 4%, transparent)'
  },
  thinner: {
    _dark: 'color-mix(in srgb, {color.gray.100} 8%, transparent)',
    _light: 'color-mix(in srgb, {color.gray.1000} 8%, transparent)'
  },
  thin: {
    _dark: 'color-mix(in srgb, {color.gray.100} 16%, transparent)',
    _light: 'color-mix(in srgb, {color.gray.1000} 16%, transparent)'
  },
  medium: {
    _dark: 'color-mix(in srgb, {color.gray.100} 40%, transparent)',
    _light: 'color-mix(in srgb, {color.gray.1000} 40%, transparent)'
  },
  thick: {
    _dark: 'color-mix(in srgb, {color.gray.100} 64%, transparent)',
    _light: 'color-mix(in srgb, {color.gray.1000} 64%, transparent)'
  },
  thicker: {
    _dark: 'color-mix(in srgb, {color.gray.100} 72%, transparent)',
    _light: 'color-mix(in srgb, {color.gray.1000} 72%, transparent)'
  },
  thickest: {
    _dark: 'color-mix(in srgb, {color.gray.100} 76%, transparent)',
    _light: 'color-mix(in srgb, {color.gray.1000} 76%, transparent)'
  },
  inverse: {
    thinnest: {
      _dark: '{overlay.fixed.light.thinnest}',
      _light: '{overlay.fixed.dark.thinnest}'
    },
    thinner: {
      _dark: '{overlay.fixed.light.thinner}',
      _light: '{overlay.fixed.dark.thinner}'
    },
    thin: {
      _dark: '{overlay.fixed.light.thin}',
      _light: '{overlay.fixed.dark.thin}'
    },
    medium: {
      _dark: '{overlay.fixed.light.medium}',
      _light: '{overlay.fixed.dark.medium}'
    },
    thick: {
      _dark: '{overlay.fixed.light.thick}',
      _light: '{overlay.fixed.dark.thick}'
    },
    thicker: {
      _dark: '{overlay.fixed.light.thicker}',
      _light: '{overlay.fixed.dark.thicker}'
    },
    thickest: {
      _dark: '{overlay.fixed.light.thickest}',
      _light: '{overlay.fixed.dark.thickest}'
    }
  },
  fixed: {
    dark: {
      thinnest: {
        _dark: '{overlay.thinnest}',
        _light: 'color-mix(in srgb, {color.gray.100} 4%, transparent)'
      },
      thinner: {
        _dark: '{overlay.thinner}',
        _light: 'color-mix(in srgb, {color.gray.100} 8%, transparent)'
      },
      thin: {
        _dark: '{overlay.thin}',
        _light: 'color-mix(in srgb, {color.gray.100} 16%, transparent)'
      },
      medium: {
        _dark: '{overlay.medium}',
        _light: 'color-mix(in srgb, {color.gray.100} 40%, transparent)'
      },
      thick: {
        _dark: '{overlay.thick}',
        _light: 'color-mix(in srgb, {color.gray.100} 64%, transparent)'
      },
      thicker: {
        _dark: '{overlay.thicker}',
        _light: 'color-mix(in srgb, {color.gray.100} 72%, transparent)'
      },
      thickest: {
        _dark: '{overlay.thickest}',
        _light: 'color-mix(in srgb, {color.gray.100} 76%, transparent)'
      }
    },
    light: {
      thinnest: {
        _dark: 'color-mix(in srgb, {color.gray.1000} 4%, transparent)',
        _light: '{overlay.thinnest}'
      },
      thinner: {
        _dark: 'color-mix(in srgb, {color.gray.1000} 8%, transparent)',
        _light: '{overlay.thinner}'
      },
      thin: {
        _dark: 'color-mix(in srgb, {color.gray.1000} 16%, transparent)',
        _light: '{overlay.thin}'
      },
      medium: {
        _dark: 'color-mix(in srgb, {color.gray.1000} 40%, transparent)',
        _light: '{overlay.medium}'
      },
      thick: {
        _dark: 'color-mix(in srgb, {color.gray.1000} 64%, transparent)',
        _light: '{overlay.thick}'
      },
      thicker: {
        _dark: 'color-mix(in srgb, {color.gray.1000} 72%, transparent)',
        _light: '{overlay.thicker}'
      },
      thickest: {
        _dark: 'color-mix(in srgb, {color.gray.1000} 76%, transparent)',
        _light: '{overlay.thickest}'
      }
    }
  }
};
