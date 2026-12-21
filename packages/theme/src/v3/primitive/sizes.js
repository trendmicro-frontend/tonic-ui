import getUnitTokens from '../../utils/getUnitTokens';

export const size = {
  rem: Object.assign(getUnitTokens('rem'), { '1.5q': '.09375rem' }),
  px: Object.assign(getUnitTokens('px'), { '1.5q': '1.5px' }),
};
