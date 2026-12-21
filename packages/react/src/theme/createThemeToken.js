import { get } from '@tonic-ui/utils';
import { cssTokenPath, isCSSLength, resolveColorPath, toCSSVariable } from '@tonic-ui/utils/internal';
import pixelize from '../utils/pixelize';
import { getModeBindings } from './utils/css-vars';

/** @typedef {MathExpression | string | number} MathOperand */
/**
 * @typedef {Object} ThemeToken
 * @property {(key: string | number | undefined) => MathExpression} borderWidth
 * @property {(key: string | number | undefined) => MathExpression} outlineWidth
 * @property {(key: string | number | undefined, defaultValue?: string | number) => MathExpression} size
 * @property {(key: string | number | undefined, defaultValue?: string | number) => MathExpression} space
 * @property {(key: string | undefined, defaultValue?: string) => { css(): string | undefined }} color
 */

const percentage = /^\s*[+-]?(?:\d+|\d*\.\d+)(?:e[+-]?\d+)?%\s*$/i;
const length = (value) => {
  if (Number.isFinite(value)) {
    return pixelize(value);
  }
  if (value === '0') {
    return '0px';
  }
  return isCSSLength(value) || (typeof value === 'string' && percentage.test(value)) ? value : undefined;
};

class MathExpression {
  constructor(value) {
    /** @private @readonly */
    this._value = value;
    Object.freeze(this);
  }

  /** @private */
  combine(operator, operand) {
    if (this._value === undefined) {
      return this;
    }
    const right = operand instanceof MathExpression ? operand.css() : length(operand);
    return right === undefined ? invalid : new MathExpression(`calc(${this._value} ${operator} ${right})`);
  }

  /** @param {MathOperand} value A CSS length, percentage, pixel count, or expression. @returns {MathExpression} */
  add(value) {
    return this.combine('+', value);
  }

  /** @param {MathOperand} value A CSS length, percentage, pixel count, or expression. @returns {MathExpression} */
  sub(value) {
    return this.combine('-', value);
  }

  /** @returns {MathExpression} The expression with its sign reversed. */
  negate() {
    return this.scale(-1);
  }

  /** @param {number} factor A finite, unitless multiplier. @returns {MathExpression} */
  scale(factor) {
    if (this._value === undefined || !Number.isFinite(factor)) {
      return invalid;
    }
    return new MathExpression(`calc(${this._value} * ${factor})`);
  }

  /** @returns {string | undefined} CSS value, or undefined for missing tokens or unsupported operands. */
  css() {
    return this._value;
  }
}

const invalid = new MathExpression(undefined);

const cssValue = (theme, mode, scale, key, value) => {
  if (theme.useCSSVariables) {
    const path = cssTokenPath(theme[scale], key);
    const name = toCSSVariable(`${scale}.${path}`, { prefix: theme.cssVariablePrefix });
    const variable = mode ? getModeBindings(theme.cssVariables)?.[name]?.[mode] ?? name : name;
    if (typeof theme.cssVariables[variable] === 'string') {
      return `var(${variable})`;
    }
  }
  return value;
};

const createLengthExpression = (theme, mode, scale, key, defaultValue) => {
  const validKey = typeof key === 'string' ? key.length > 0 : Number.isFinite(key);
  let entry = validKey ? get(theme[scale], key) : undefined;
  if (validKey && entry === undefined && (scale === 'borderWidth' || scale === 'outlineWidth') && key !== 'none') {
    scale = 'size';
    entry = get(theme.size, key);
  }
  if (entry === undefined) {
    const fallback = length(defaultValue);
    return fallback === undefined ? invalid : new MathExpression(fallback);
  }
  const raw = entry?.main ?? entry;
  const value = length(raw);
  if (value === undefined) {
    return invalid;
  }
  // Numeric custom properties are unitless. Use the pixel length instead.
  const css = typeof raw === 'string' && raw !== '0' ? cssValue(theme, mode, scale, key, value) : value;
  return new MathExpression(css);
};

// Match width longhands, but use a length for zero inside calc().
const createWidthExpression = (theme, mode, scale, key) => {
  if (key === 0 || key === '0') {
    return new MathExpression('0px');
  }
  if (isCSSLength(key) && !/q\s*$/i.test(key)) {
    return new MathExpression(key);
  }
  return createLengthExpression(theme, mode, scale, key, key);
};

/**
 * @param {ThemeScales} theme
 * @param {'light' | 'dark'} [mode]
 * @returns {ThemeToken}
 */
const createThemeToken = (theme, mode) => Object.freeze({
  borderWidth: key => createWidthExpression(theme, mode, 'borderWidth', key),
  outlineWidth: key => createWidthExpression(theme, mode, 'outlineWidth', key),
  size: (key, defaultValue) => createLengthExpression(theme, mode, 'size', key, defaultValue),
  space: (key, defaultValue) => createLengthExpression(theme, mode, 'space', key, defaultValue),
  color: (key, defaultValue) => {
    const raw = typeof key === 'string' && key ? theme.get(`color.${key}`) : undefined;
    const path = theme.useCSSVariables ? resolveColorPath(theme.color, key) : key;
    const value = typeof raw === 'string' ? cssValue(theme, mode, 'color', path, raw) : undefined;
    const fallback = raw === undefined && typeof defaultValue === 'string' ? defaultValue : undefined;
    return Object.freeze({ css: () => value ?? fallback });
  },
});

export default createThemeToken;
