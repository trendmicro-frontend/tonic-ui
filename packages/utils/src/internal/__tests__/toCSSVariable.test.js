import { toCSSVariable } from '../toCSSVariable';

describe('toCSSVariable', () => {
  describe('Basic conversions', () => {
    it('should handle scale tokens', () => {
      expect(toCSSVariable('space.4x', { prefix: 'tonic' }))
        .toBe('--tonic-space-4x');
      expect(toCSSVariable('size.12x', { prefix: 'tonic' }))
        .toBe('--tonic-size-12x');
      expect(toCSSVariable('radius.sm', { prefix: 'tonic' }))
        .toBe('--tonic-radius-sm');
    });

    it('should convert spaces to underscores', () => {
      expect(toCSSVariable('color.light gray', { prefix: 'tonic' }))
        .toBe('--tonic-color-light_gray');
    });

    it('should preserve hyphens in token names', () => {
      expect(toCSSVariable('color.blue-50', { prefix: 'tonic' }))
        .toBe('--tonic-color-blue-50');
    });

    it('should work without prefix', () => {
      expect(toCSSVariable('color.white.primary', {}))
        .toBe('--color-white-primary');
    });

    it('should work with empty prefix', () => {
      expect(toCSSVariable('color.white.primary', { prefix: '' }))
        .toBe('--color-white-primary');
    });

    it('should handle empty name', () => {
      expect(toCSSVariable('', { prefix: 'tonic' }))
        .toBe('--tonic');
    });

    it('should handle custom delimiter', () => {
      expect(toCSSVariable('color.white.primary', { prefix: 'custom', delimiter: '_' }))
        .toBe('--custom_color_white_primary');
    });

    it('should preserve leading underscores for special tokens', () => {
      expect(toCSSVariable('color._highlight', { prefix: 'tonic' }))
        .toBe('--tonic-color-_highlight');
    });

    it('should preserve trailing underscores', () => {
      expect(toCSSVariable('color.white_', { prefix: 'tonic' }))
        .toBe('--tonic-color-white_');
    });

    it('should handle mixed separators', () => {
      expect(toCSSVariable('color.red:60.dark', { prefix: 'tonic' }))
        .toBe('--tonic-color-red_60-dark');
    });

    it('should replace non-alphanumeric with underscore', () => {
      expect(toCSSVariable('color.test@value', { prefix: 'tonic' }))
        .toBe('--tonic-color-test_value');
    });
  });

  describe('v3 color tokens', () => {
    const testCases = [
      ['color.red:100', '--tonic-color-red_100'],
      ['color.red:90', '--tonic-color-red_90'],
      ['color.red:60', '--tonic-color-red_60'],
      ['color.blue:60', '--tonic-color-blue_60'],
      ['color.gray:50', '--tonic-color-gray_50'],
      ['color.white:emphasis', '--tonic-color-white_emphasis'],
      ['color.white:primary', '--tonic-color-white_primary'],
      ['color.white:secondary', '--tonic-color-white_secondary'],
      ['color.white:tertiary', '--tonic-color-white_tertiary'],
      ['color.black:emphasis', '--tonic-color-black_emphasis'],
      ['color.black:primary', '--tonic-color-black_primary'],
      ['color.black:secondary', '--tonic-color-black_secondary'],
      ['color.black:tertiary', '--tonic-color-black_tertiary'],
    ];

    testCases.forEach(([input, expected]) => {
      it(`should convert ${input} to ${expected}`, () => {
        expect(toCSSVariable(input, { prefix: 'tonic' })).toBe(expected);
      });
    });
  });

  describe('v4 semantic color tokens', () => {
    const testCases = [
      // Text tokens
      ['color.text.primary', '--tonic-color-text-primary'],
      ['color.text.secondary', '--tonic-color-text-secondary'],
      ['color.text.tertiary', '--tonic-color-text-tertiary'],
      ['color.text.accent', '--tonic-color-text-accent'],
      ['color.text.disabled', '--tonic-color-text-disabled'],

      // Background tokens
      ['color.background.low', '--tonic-color-background-low'],
      ['color.background.high', '--tonic-color-background-high'],
      ['color.background.highest', '--tonic-color-background-highest'],

      // Border tokens
      ['color.border.primary', '--tonic-color-border-primary'],
      ['color.border.secondary', '--tonic-color-border-secondary'],
      ['color.border.tertiary', '--tonic-color-border-tertiary'],
      ['color.border._primary.hovered', '--tonic-color-border-_primary-hovered'],
      ['color.border._primary.selected', '--tonic-color-border-_primary-selected'],

      // Action tokens
      ['color.actions.hovered', '--tonic-color-actions-hovered'],
      ['color.actions.selected', '--tonic-color-actions-selected'],

      // Alert tokens
      ['color.alert.riskLevel.high.text', '--tonic-color-alert-riskLevel-high-text'],
      ['color.alert.severity.critical.text', '--tonic-color-alert-severity-critical-text'],

      // Internal tokens
      ['color.text._fixed.dark.primary', '--tonic-color-text-_fixed-dark-primary'],
      ['color.text._fixed.light.primary', '--tonic-color-text-_fixed-light-primary'],
      ['color._highlight', '--tonic-color-_highlight'],
    ];

    testCases.forEach(([input, expected]) => {
      it(`should convert ${input} to ${expected}`, () => {
        expect(toCSSVariable(input, { prefix: 'tonic' })).toBe(expected);
      });
    });
  });
});
