import { Stack, Tag } from '@tonic-ui/react';

const solidColors = [
  {
    label: 'Light gray',
    backgroundColor: 'component.tags.foreground.gray',
    color: 'component.tags.onForeground.gray',
  },
  {
    label: 'Red',
    backgroundColor: 'error.overlay',
    color: 'error.onOverlay.text',
  },
  {
    label: 'Magenta',
    backgroundColor: 'component.tags.foreground.magenta',
    color: 'component.tags.onForeground.magenta',
  },
  {
    label: 'Purple',
    backgroundColor: 'component.tags.foreground.purple',
    color: 'component.tags.onForeground.purple',
  },
  {
    label: 'Blue',
    backgroundColor: 'component.tags.foreground.blue',
    color: 'component.tags.onForeground.blue',
  },
  {
    label: 'Green',
    backgroundColor: 'component.tags.foreground.green',
    color: 'component.tags.onForeground.green',
  },
  {
    label: 'Teal',
    backgroundColor: 'component.tags.foreground.teal',
    color: 'component.tags.onForeground.teal',
  },
  {
    label: 'Cyan',
    backgroundColor: 'component.tags.foreground.cyan',
    color: 'component.tags.onForeground.cyan',
  },
];

const outlineColors = [
  {
    label: 'Light gray',
    borderColor: 'component.tags.border.gray',
    color: 'component.tags.onBackground.gray',
  },
  {
    label: 'Red',
    borderColor: 'error.border',
    color: 'error.text',
  },
  {
    label: 'Magenta',
    borderColor: 'component.tags.border.magenta',
    color: 'component.tags.onBackground.magenta',
  },
  {
    label: 'Purple',
    borderColor: 'component.tags.border.purple',
    color: 'component.tags.onBackground.purple',
  },
  {
    label: 'Blue',
    borderColor: 'component.tags.border.blue',
    color: 'component.tags.onBackground.blue',
  },
  {
    label: 'Green',
    borderColor: 'component.tags.border.green',
    color: 'component.tags.onBackground.green',
  },
  {
    label: 'Teal',
    borderColor: 'component.tags.border.teal',
    color: 'component.tags.onBackground.teal',
  },
  {
    label: 'Cyan',
    borderColor: 'component.tags.border.cyan',
    color: 'component.tags.onBackground.cyan',
  },
];

const App = () => {
  return (
    <Stack spacing="4x">
      <Stack direction="row" spacing="2x" shouldWrapChildren>
        {solidColors.map(({ backgroundColor, color, label }) => (
          <Tag key={label} backgroundColor={backgroundColor} color={color} variant="solid">{label}</Tag>
        ))}
      </Stack>
      <Stack direction="row" spacing="2x" shouldWrapChildren>
        {solidColors.map(({ backgroundColor, color, label }) => (
          <Tag key={label} backgroundColor={backgroundColor} color={color} variant="solid" borderRadius="lg">{label}</Tag>
        ))}
      </Stack>
      <Stack direction="row" spacing="2x" shouldWrapChildren>
        {outlineColors.map(({ borderColor, color, label }) => (
          <Tag key={label} borderColor={borderColor} color={color} variant="outline">{label}</Tag>
        ))}
      </Stack>
      <Stack direction="row" spacing="2x" shouldWrapChildren>
        {outlineColors.map(({ borderColor, color, label }) => (
          <Tag key={label} borderColor={borderColor} color={color} variant="outline" borderRadius="lg">{label}</Tag>
        ))}
      </Stack>
    </Stack>
  );
};

export default App;
