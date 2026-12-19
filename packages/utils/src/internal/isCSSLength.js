const cssLength = /^\s*(?:[+-]?(?:\d+|\d*\.\d+)(?:e[+-]?\d+)?(?:px|r?em|r?ex|r?ch|r?cap|r?ic|r?lh|[sld]?v(?:w|h|i|b|min|max)|cq(?:w|h|i|b|min|max)|cm|mm|q|in|pc|pt)\s*$|(?:var|env|calc|min|max|clamp)\(.+\)\s*$)/i;

export const isCSSLength = (value) => typeof value === 'string' && cssLength.test(value);
