import system from '../core/system';

const group = 'typography';
const config = {
  fontFamily: {
    property: 'fontFamily',
    scale: 'fontFamily',
  },
  fontSize: {
    property: 'fontSize',
    scale: 'fontSize',
  },
  fontStyle: true,
  fontWeight: {
    property: 'fontWeight',
    scale: 'fontWeight',
  },
  letterSpacing: {
    property: 'letterSpacing',
    scale: 'letterSpacing',
  },
  lineBreak: true,
  lineHeight: {
    property: 'lineHeight',
    scale: 'lineHeight',
  },
  overflowWrap: true,
  textAlign: true,
  textEmphasis: true,
  textIndent: true,
  textJustify: true,
  textOverflow: true,
  textTransform: true,
  whiteSpace: true,
  wordBreak: true,
  wordSpacing: true,
};

const typography = system(config, { group });

export default typography;
