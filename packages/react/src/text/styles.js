import { useTheme } from '../theme';

const useTextStyle = ({ size }) => {
  const { fontSize, lineHeight } = useTheme();

  return {
    display: 'block', // Apply 'display: block' to ensure Text-based components behave as block-level elements
    fontSize: fontSize?.[size],
    lineHeight: lineHeight?.[size],
  };
};

const useTextLabelStyle = ({ size }) => {
  const textStyle = useTextStyle({ size });
  const color = 'text.secondary';

  return {
    ...textStyle,
    color,
  };
};

export {
  useTextStyle,
  useTextLabelStyle,
};
