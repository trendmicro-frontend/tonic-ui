import { act, fireEvent, render, renderHook, screen } from '@testing-library/react';
import { Pagination, PaginationItem, usePagination } from '@tonic-ui/react/src';
import { render as renderStyled } from '@tonic-ui/react/test-utils/render';
import React, { createRef } from 'react';

const NativePagination = ({ buttonProps, ...options }) => {
  const { items, getRootProps, getItemProps } = usePagination(options);
  return (
    <nav {...getRootProps({ 'aria-label': 'Results' })}>
      {items.map(item => {
        const props = item.page === 2 && item.type === 'page' ? buttonProps : undefined;
        return (
          <button
            key={item.type === 'page' ? item.page : item.type}
            type="button"
            {...getItemProps({ item, ...props })}
          >
            {item.type === 'page' ? item.page : item.type}
          </button>
        );
      })}
    </nav>
  );
};

describe('usePagination', () => {
  it('keeps native button semantics, refs and consumer cancellation without a provider', () => {
    const ref = createRef();
    const onChange = jest.fn();
    const onClick = jest.fn(event => event.preventDefault());
    const buttonProps = { ref, onClick, 'aria-label': 'Second page' };
    render(<NativePagination count={4} buttonProps={buttonProps} onChange={onChange} />);
    expect(screen.getByRole('navigation', { name: 'Results' })).toBeInTheDocument();
    const button = screen.getByRole('button', { name: 'Second page' });
    expect(ref.current).toBe(button);
    expect(button).not.toHaveAttribute('page');
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onChange).not.toHaveBeenCalled();
    onClick.mockImplementation(() => {});
    fireEvent.click(button);
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith(2);
    expect(button).toHaveAttribute('aria-current', 'page');
    expect(button).toHaveAttribute('data-selected', '');
    fireEvent.click(button);
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it.each([
    ['boundaryCount', NaN],
    ['boundaryCount', Infinity],
    ['siblingCount', NaN],
    ['siblingCount', Infinity],
  ])('uses the default window for %s = %s', (option, value) => {
    const { result } = renderHook(() => usePagination({ count: 20, page: 10, [option]: value }));
    const { items } = result.current;
    expect(items.map(item => item.page)).toEqual([9, 1, 7, 9, 10, 11, 13, 20, 11]);
    expect(items.filter(item => item.selected).map(item => item.page)).toEqual([10]);
  });

  it('uses non-submit buttons and cannot re-enable a boundary control', () => {
    const { result } = renderHook(() => usePagination({ count: 3 }));
    const { items, getItemProps } = result.current;
    const previous = getItemProps({ item: items[0], disabled: false });
    expect(previous.disabled).toBe(true);
    for (const item of items) {
      expect(getItemProps({ item }).type).toBe('button');
    }
  });

  it('requests controlled changes without committing them until the parent updates', () => {
    const onChange = jest.fn();
    const { result, rerender } = renderHook(page => usePagination({ count: 5, page, onChange }), { initialProps: 2 });
    act(() => result.current.setPage(4));
    expect(onChange).toHaveBeenCalledWith(4);
    expect(result.current.page).toBe(2);
    rerender(4);
    expect(result.current.items.find(item => item.selected).page).toBe(4);
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('rejects invalid, repeated and disabled requests and handles shrinking or empty ranges', () => {
    const onChange = jest.fn();
    const { result, rerender } = renderHook(options => usePagination({ ...options, onChange }), {
      initialProps: { count: 5 },
    });
    for (const page of [0, -1, 1, 2.5, 6, NaN, Infinity]) {
      act(() => result.current.setPage(page));
    }
    rerender({ count: 5, disabled: true });
    act(() => result.current.setPage(3));
    expect(result.current.page).toBe(1);
    expect(onChange).not.toHaveBeenCalled();
    rerender({ count: 5 });
    act(() => result.current.setPage(5));
    expect(result.current.page).toBe(5);
    rerender({ count: 3 });
    expect(result.current.page).toBe(3);
    expect(result.current.items.find(item => item.type === 'next').disabled).toBe(true);
    rerender({ count: 0 });
    expect(result.current.page).toBe(0);
    expect(result.current.items).toEqual([]);
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it.each([
    ['native', NativePagination],
    ['styled', Pagination],
  ])('keeps both ellipsis jumps operable in %s controls', (_, Component) => {
    const onChange = jest.fn();
    const { rerender } = renderStyled(<Component count={20} defaultPage={10} onChange={onChange} />);
    fireEvent.click(screen.getByRole('button', { name: 'Go to page 7' }));
    expect(screen.getByRole('button', { name: 'Page 7' })).toHaveAttribute('aria-current', 'page');
    fireEvent.click(screen.getByRole('button', { name: 'Go to page 10' }));
    expect(onChange.mock.calls).toEqual([[7], [10]]);
    rerender(<Component count={20} disabled onChange={onChange} />);
    const next = screen.getByRole('button', { name: 'Go to next page' });
    expect(next).toBeDisabled();
    fireEvent.click(next);
    expect(onChange).toHaveBeenCalledTimes(2);
  });

  it('preserves the current page semantics for a standalone item', () => {
    renderStyled(<PaginationItem page={3} selected />);
    expect(screen.getByRole('button', { name: 'Page 3' })).toHaveAttribute('aria-current', 'page');
  });
});
