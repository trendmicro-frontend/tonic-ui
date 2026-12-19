import { Stack, Tag, useColorMode } from '@tonic-ui/react';

const App = () => {
  const [colorMode] = useColorMode();
  const solidColors = {
    dark: [
      {
        label: 'Light gray',
        backgroundColor: '#424242',
        color: '#e0e0e0'
      },
      {
        label: 'Red',
        backgroundColor: '#b80003',
        color: '#fcc3c4'
      },
      {
        label: 'Magenta',
        backgroundColor: '#b3004c',
        color: '#fcc3d8'
      },
      {
        label: 'Purple',
        backgroundColor: '#6304ca',
        color: '#ddc3fc'
      },
      {
        label: 'Blue',
        backgroundColor: '#003db8',
        color: '#c3d6fc'
      },
      {
        label: 'Green',
        backgroundColor: '#00712e',
        color: '#89f6b2'
      },
      {
        label: 'Teal',
        backgroundColor: '#00755f',
        color: '#89f6df'
      },
      {
        label: 'Cyan',
        backgroundColor: '#006496',
        color: '#89f0f6'
      },
    ],
    light: [
      {
        label: 'Light gray',
        backgroundColor: '#e0e0e0',
        color: 'rgba(0, 0, 0, 1.0)'
      },
      {
        label: 'Red',
        backgroundColor: '#fcc3c4',
        color: '#6e0002'
      },
      {
        label: 'Magenta',
        backgroundColor: '#fcc3d8',
        color: '#750037'
      },
      {
        label: 'Purple',
        backgroundColor: '#ddc3fc',
        color: '#460086'
      },
      {
        label: 'Blue',
        backgroundColor: '#c3d6fc',
        color: '#002a7e'
      },
      {
        label: 'Green',
        backgroundColor: '#89f6b2',
        color: '#003011'
      },
      {
        label: 'Teal',
        backgroundColor: '#89f6df',
        color: '#004034'
      },
      {
        label: 'Cyan',
        backgroundColor: '#89f0f6',
        color: '#003664'
      },
    ]
  }[colorMode];
  const outlineColors = {
    dark: [
      {
        label: 'Light gray',
        borderColor: '#adadad',
        color: '#adadad'
      },
      {
        label: 'Red',
        borderColor: '#f24c4f',
        color: '#f24c4f'
      },
      {
        label: 'Magenta',
        borderColor: '#e94181',
        color: '#e94181'
      },
      {
        label: 'Purple',
        borderColor: '#ab6ff3',
        color: '#ab6ff3'
      },
      {
        label: 'Blue',
        borderColor: '#578aef',
        color: '#578aef'
      },
      {
        label: 'Green',
        borderColor: '#00a94f',
        color: '#00a94f'
      },
      {
        label: 'Teal',
        borderColor: '#00a584',
        color: '#00a584'
      },
      {
        label: 'Cyan',
        borderColor: '#0095bf',
        color: '#0095bf'
      },
    ],
    light: [
      {
        label: 'Light gray',
        borderColor: '#5e5e5e',
        color: '#5e5e5e'
      },
      {
        label: 'Red',
        borderColor: '#e52630',
        color: '#e52630'
      },
      {
        label: 'Magenta',
        borderColor: '#dc1d68',
        color: '#dc1d68'
      },
      {
        label: 'Purple',
        borderColor: '#ab6ff3',
        color: '#ab6ff3'
      },
      {
        label: 'Blue',
        borderColor: '#1e5ede',
        color: '#1e5ede'
      },
      {
        label: 'Green',
        borderColor: '#008539',
        color: '#008539'
      },
      {
        label: 'Teal',
        borderColor: '#00866c',
        color: '#00866c'
      },
      {
        label: 'Cyan',
        borderColor: '#0075a5',
        color: '#0075a5'
      },
    ]
  }[colorMode];

  return (
    <Stack spacing="4x">
      <Stack direction="row" spacing="2x" shouldWrapChildren>
        {solidColors.map(({ backgroundColor, color, label }, index) => (
          <Tag key={label} backgroundColor={backgroundColor} color={color} variant="solid">{label}</Tag>
        ))}
      </Stack>
      <Stack direction="row" spacing="2x" shouldWrapChildren>
        {solidColors.map(({ backgroundColor, color, label }, index) => (
          <Tag key={label} backgroundColor={backgroundColor} color={color} variant="solid" borderRadius="lg">{label}</Tag>
        ))}
      </Stack>
      <Stack direction="row" spacing="2x" shouldWrapChildren>
        {outlineColors.map(({ borderColor, color, label }, index) => (
          <Tag key={label} borderColor={borderColor} color={color} variant="outline">{label}</Tag>
        ))}
      </Stack>
      <Stack direction="row" spacing="2x" shouldWrapChildren>
        {outlineColors.map(({ borderColor, color, label }, index) => (
          <Tag key={label} borderColor={borderColor} color={color} variant="outline" borderRadius="lg">{label}</Tag>
        ))}
      </Stack>
    </Stack>
  );
};

export default App;
