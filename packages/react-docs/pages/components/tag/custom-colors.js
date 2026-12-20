import { Stack, Tag } from '@tonic-ui/react';

const solidColors = [
  {
    label: 'Light gray',
    backgroundColor: '_component.tags.foreground.gray',
    color: '_component.tags.onForeground.gray',
  },
  {
    label: 'Red',
    backgroundColor: 'error._overlay',
    color: 'error._onOverlay.text',
  },
  {
    label: 'Magenta',
    backgroundColor: '_component.tags.foreground.magenta',
    color: '_component.tags.onForeground.magenta',
  },
  {
    label: 'Purple',
    backgroundColor: '_component.tags.foreground.purple',
    color: '_component.tags.onForeground.purple',
  },
  {
    label: 'Blue',
    backgroundColor: '_component.tags.foreground.blue',
    color: '_component.tags.onForeground.blue',
  },
  {
    label: 'Green',
    backgroundColor: '_component.tags.foreground.green',
    color: '_component.tags.onForeground.green',
  },
  {
    label: 'Teal',
    backgroundColor: '_component.tags.foreground.teal',
    color: '_component.tags.onForeground.teal',
  },
  {
    label: 'Cyan',
    backgroundColor: '_component.tags.foreground.cyan',
    color: '_component.tags.onForeground.cyan',
  },
];

const outlineColors = [
  {
    label: 'Light gray',
    borderColor: '_component.tags.border.gray',
    color: '_component.tags.onBackground.gray',
  },
  {
    label: 'Red',
    borderColor: 'error.border',
    color: 'error.text',
  },
  {
    label: 'Magenta',
    borderColor: '_component.tags.border.magenta',
    color: '_component.tags.onBackground.magenta',
  },
  {
    label: 'Purple',
    borderColor: '_component.tags.border.purple',
    color: '_component.tags.onBackground.purple',
  },
  {
    label: 'Blue',
    borderColor: '_component.tags.border.blue',
    color: '_component.tags.onBackground.blue',
  },
  {
    label: 'Green',
    borderColor: '_component.tags.border.green',
    color: '_component.tags.onBackground.green',
  },
  {
    label: 'Teal',
    borderColor: '_component.tags.border.teal',
    color: '_component.tags.onBackground.teal',
  },
  {
    label: 'Cyan',
    borderColor: '_component.tags.border.cyan',
    color: '_component.tags.onBackground.cyan',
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
