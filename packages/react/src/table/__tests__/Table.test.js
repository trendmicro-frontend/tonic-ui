import { render } from '@tonic-ui/react/test-utils/render';
import { testA11y } from '@tonic-ui/react/test-utils/accessibility';
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableCell,
} from '@tonic-ui/react/src';
import React from 'react';

describe('Table', () => {
  it('uses the default divider when the width is explicitly undefined', () => {
    const { getByText } = render(
      <Table>
        <TableHeader>
          <TableRow><TableCell borderBottomWidth={undefined}>Header</TableCell></TableRow>
        </TableHeader>
        <TableBody>
          <TableRow><TableCell borderBottomWidth={undefined}>Body</TableCell></TableRow>
        </TableBody>
      </Table>
    );

    expect(getByText('Header')).toHaveStyleRule('border-bottom-width', 'var(--tonic-borderWidth-2)');
    expect(getByText('Body')).toHaveStyleRule('border-bottom-width', 'var(--tonic-borderWidth-1)');
  });

  it.each([['sm', '1x'], ['md', '2x'], ['lg', '3x']])('keeps %s cell spacing when the divider changes', (size, space) => {
    const { getByText } = render(
      <Table size={size}>
        <TableBody>
          <TableRow>
            <TableCell borderBottomWidth="2q">Expanded</TableCell>
            <TableCell borderBottomWidth={0}>Dragging</TableCell>
            <TableCell borderBottomWidth="3px">Literal</TableCell>
            <TableCell borderBottomWidth="thin">Semantic</TableCell>
            <TableCell borderBottomWidth="medium">Keyword</TableCell>
            <TableCell borderBottomWidth="2q" pb="4x">Custom</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );
    const padding = `var(--tonic-space-${space})`;
    expect(getByText('Expanded')).toHaveStyleRule('padding-bottom', `calc(${padding} - var(--tonic-size-2q))`);
    expect(getByText('Dragging')).toHaveStyleRule('padding-bottom', padding);
    expect(getByText('Literal')).toHaveStyleRule('padding-bottom', `calc(${padding} - 3px)`);
    expect(getByText('Semantic')).toHaveStyleRule('border-bottom-width', 'var(--tonic-borderWidth-thin)');
    expect(getByText('Semantic')).toHaveStyleRule('padding-bottom', `calc(${padding} - var(--tonic-borderWidth-thin))`);
    expect(getByText('Keyword')).toHaveStyleRule('border-bottom-width', 'medium');
    expect(getByText('Keyword')).toHaveStyleRule('padding-bottom', padding);
    expect(getByText('Custom')).toHaveStyleRule('padding-bottom', 'var(--tonic-space-4x)');
  });

  it('should render correctly with `flexbox` layout', async () => {
    const renderOptions = {};

    const { container } = render((
      <Table layout="flexbox">
        <TableHeader>
          <TableRow>
            <TableCell>
              Header Cell 1
            </TableCell>
            <TableCell>
              Header Cell 2
            </TableCell>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>
              Row 1, Cell 1
            </TableCell>
            <TableCell>
              Row 1, Cell 2
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell>
              Row 2, Cell 1
            </TableCell>
            <TableCell>
              Row 2, Cell 2
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    ), renderOptions);

    expect(container).toMatchSnapshot();

    await testA11y(container);
  });

  it('should render correctly with `table` layout', async () => {
    const renderOptions = {};

    const { container } = render((
      <Table layout="table">
        <TableHeader>
          <TableRow>
            <TableCell>
              Header Cell 1
            </TableCell>
            <TableCell>
              Header Cell 2
            </TableCell>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>
              Row 1, Cell 1
            </TableCell>
            <TableCell>
              Row 1, Cell 2
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell>
              Row 2, Cell 1
            </TableCell>
            <TableCell>
              Row 2, Cell 2
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    ), renderOptions);

    expect(container).toMatchSnapshot();

    await testA11y(container);
  });
});
