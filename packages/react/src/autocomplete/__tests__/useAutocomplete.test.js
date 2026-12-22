import { Autocomplete, useAutocomplete } from '@tonic-ui/react/src';
import { render as renderStyled } from '@tonic-ui/react/test-utils/render';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { createRef, useImperativeHandle, useState } from 'react';

const items = [
  { label: 'Apple' },
  { label: 'Apricot', props: { disabled: true } },
  { label: 'Grape' },
];

const BareAutocomplete = ({ apiRef, rootProps, inputProps, listProps, ...options }) => {
  const api = useAutocomplete(options);
  useImperativeHandle(apiRef, () => api, [api]);
  return (
    <>
      <div {...api.getRootProps(rootProps)}>
        <input {...api.getInputProps(inputProps)} />
      </div>
      {api.isOpen ? (
        <div {...api.getListProps(listProps)}>
          {api.filteredItems.map((item, index) => (
            <div key={item.label} {...api.getItemProps({ index, item })}>{item.label}</div>
          ))}
        </div>
      ) : null}
    </>
  );
};

const Controlled = ({ Component, onChange, onInputChange }) => {
  const [value, setValue] = useState(null);
  const [inputValue, setInputValue] = useState('');
  const handleChange = (next) => {
    setValue(next);
    onChange(next);
  };
  const handleInputChange = (next) => {
    setInputValue(next);
    onInputChange(next);
  };
  return (
    <Component
      items={items}
      value={value}
      inputValue={inputValue}
      onChange={handleChange}
      onInputChange={handleInputChange}
    />
  );
};

const flushTransitions = () => act(() => jest.runAllTimers());
const getInput = () => screen.getByRole('combobox');
const press = (input, key) => fireEvent.keyDown(input, { key });

beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  jest.useRealTimers();
});

describe.each([
  ['provider-free useAutocomplete', BareAutocomplete, render],
  ['Autocomplete', Autocomplete, renderStyled],
])('%s', (name, Component, mount) => {
  it('skips disabled options, links the active option and commits once on Enter', () => {
    const onChange = jest.fn();
    const onInputChange = jest.fn();
    const onHighlightChange = jest.fn();
    const onOpen = jest.fn();
    const onClose = jest.fn();
    mount(
      <Component
        items={items}
        onChange={onChange}
        onInputChange={onInputChange}
        onHighlightChange={onHighlightChange}
        onOpen={onOpen}
        onClose={onClose}
      />,
    );
    const input = getInput();
    act(() => input.focus());
    expect(input).toHaveAttribute('aria-expanded', 'false');
    press(input, 'ArrowDown');
    flushTransitions();
    const list = screen.getByRole('listbox');
    const [first, disabled, last] = screen.getAllByRole('option');
    expect(input).toHaveAttribute('aria-controls', list.id);
    expect(input).toHaveAttribute('aria-activedescendant', first.id);
    expect(disabled).toHaveAttribute('aria-disabled', 'true');
    press(input, 'ArrowDown');
    expect(input).toHaveAttribute('aria-activedescendant', last.id);
    expect(last).toHaveAttribute('aria-selected', 'true');
    expect(onHighlightChange).toHaveBeenLastCalledWith({ item: items[2], index: 2, reason: 'keyboard' });
    press(input, 'ArrowUp');
    expect(input).toHaveAttribute('aria-activedescendant', first.id);
    press(input, 'Enter');
    flushTransitions();
    expect(input).toHaveFocus();
    expect(input).toHaveValue('Apple');
    expect(input).not.toHaveAttribute('aria-activedescendant');
    expect(input).not.toHaveAttribute('aria-controls');
    expect(screen.queryByRole('listbox')).toBeNull();
    expect(onChange.mock.calls).toEqual([[items[0]]]);
    expect(onInputChange.mock.calls).toEqual([['Apple']]);
    expect(onOpen).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('commits a controlled pointer selection once and restores it on Escape', () => {
    const onChange = jest.fn();
    const onInputChange = jest.fn();
    mount(<Controlled Component={Component} onChange={onChange} onInputChange={onInputChange} />);
    const input = getInput();
    act(() => input.focus());
    fireEvent.change(input, { target: { value: 'ap' } });
    flushTransitions();
    const disabled = screen.getByRole('option', { name: 'Apricot' });
    fireEvent.mouseEnter(disabled);
    fireEvent.click(disabled);
    expect(input).not.toHaveAttribute('aria-activedescendant');
    expect(onChange).not.toHaveBeenCalled();
    const grape = screen.getByRole('option', { name: 'Grape' });
    fireEvent.mouseEnter(grape);
    expect(input).toHaveAttribute('aria-activedescendant', grape.id);
    expect(fireEvent.mouseDown(grape)).toBe(false);
    fireEvent.click(grape);
    flushTransitions();
    expect(input).toHaveValue('Grape');
    expect(input).toHaveAttribute('aria-expanded', 'false');
    fireEvent.change(input, { target: { value: 'gra' } });
    press(input, 'Escape');
    expect(input).toHaveValue('Grape');
    expect(input).toHaveFocus();
    expect(input).toHaveAttribute('aria-expanded', 'false');
    expect(onChange.mock.calls).toEqual([[items[2]]]);
    expect(onInputChange.mock.calls).toEqual([['ap'], ['Grape'], ['gra'], ['Grape']]);
  });

  it('does not commit a replacement option at the previous keyboard index by default', () => {
    const onChange = jest.fn();
    const { rerender } = mount(<Component items={items} onChange={onChange} />);
    const input = getInput();
    press(input, 'ArrowUp');
    flushTransitions();
    expect(input).toHaveAttribute('aria-activedescendant', screen.getByRole('option', { name: 'Grape' }).id);
    rerender(<Component items={[items[0], items[1], { label: 'Pear' }]} onChange={onChange} />);
    expect(input).not.toHaveAttribute('aria-activedescendant');
    press(input, 'Enter');
    expect(onChange).not.toHaveBeenCalled();
  });

  it('resets keyboard navigation to the first enabled option when results change', () => {
    const onChange = jest.fn();
    const view = options => <Component items={options} autoHighlight onChange={onChange} />;
    const { rerender } = mount(view(items));
    const input = getInput();
    press(input, 'ArrowUp');
    flushTransitions();
    rerender(view([...items]));
    expect(input).toHaveAttribute('aria-activedescendant', screen.getByRole('option', { name: 'Grape' }).id);
    const results = [items[1], { label: 'Pear' }, { label: 'Plum' }];
    rerender(view(results));
    expect(input).toHaveAttribute('aria-activedescendant', screen.getByRole('option', { name: 'Pear' }).id);
    press(input, 'Enter');
    expect(onChange.mock.calls).toEqual([[results[1]]]);
  });

  it('honors ArrowUp on open and ignores Enter during composition', () => {
    const onChange = jest.fn();
    mount(<Component items={items} autoHighlight onChange={onChange} />);
    const input = getInput();
    press(input, 'ArrowUp');
    flushTransitions();
    expect(input).toHaveAttribute('aria-activedescendant', screen.getByRole('option', { name: 'Grape' }).id);
    fireEvent.keyDown(input, { key: 'Enter', isComposing: true });
    expect(onChange).not.toHaveBeenCalled();
    fireEvent.change(input, { target: { value: 'app' } });
    press(input, 'Enter');
    expect(onChange.mock.calls).toEqual([[items[0]]]);
  });

  it('drops the active descendant when filtering leaves no selectable options', () => {
    const onChange = jest.fn();
    mount(<Component items={items} autoHighlight onChange={onChange} />);
    const input = getInput();
    fireEvent.click(input);
    flushTransitions();
    expect(input).toHaveAttribute('aria-activedescendant', screen.getByRole('option', { name: 'Apple' }).id);
    for (const text of ['apri', 'xyz']) {
      fireEvent.change(input, { target: { value: text } });
      expect(input).not.toHaveAttribute('aria-activedescendant');
      press(input, 'ArrowDown');
      press(input, 'ArrowUp');
      press(input, 'Enter');
      expect(input).not.toHaveAttribute('aria-activedescendant');
      expect(input).toHaveValue(text);
      expect(onChange).not.toHaveBeenCalled();
    }
    expect(screen.queryByRole('option')).toBeNull();
  });

  it('lets item handlers cancel hover and selection', () => {
    const cancel = jest.fn((event) => event.preventDefault());
    const onChange = jest.fn();
    const options = [{ label: 'Apple', props: { onClick: cancel, onMouseEnter: cancel } }];
    mount(<Component items={options} onChange={onChange} />);
    const input = getInput();
    fireEvent.click(input);
    flushTransitions();
    const option = screen.getByRole('option');
    fireEvent.mouseEnter(option);
    fireEvent.click(option);
    expect(cancel).toHaveBeenCalledTimes(2);
    expect(input).not.toHaveAttribute('aria-activedescendant');
    expect(input).toHaveAttribute('aria-expanded', 'true');
    expect(onChange).not.toHaveBeenCalled();
  });
});

describe('useAutocomplete getters and actions', () => {
  it('merges consumer refs, keeps list interactions inside and refocuses after clearing', () => {
    const apiRef = createRef();
    const root = createRef();
    const input = createRef();
    const list = createRef();
    const onChange = jest.fn();
    const onInputChange = jest.fn();
    render(
      <BareAutocomplete
        apiRef={apiRef}
        items={items}
        defaultValue={items[0]}
        rootProps={{ ref: root }}
        inputProps={{ ref: input }}
        listProps={{ ref: list }}
        onChange={onChange}
        onInputChange={onInputChange}
      />,
    );
    expect(input.current).toBe(getInput());
    expect(root.current).toBe(input.current.parentElement);
    expect(apiRef.current.anchorRef.current).toBe(root.current);
    expect(input.current).toHaveValue('Apple');
    act(() => apiRef.current.open());
    expect(list.current).toBe(screen.getByRole('listbox'));
    expect(apiRef.current.contentRef.current).toBe(list.current);
    expect(list.current.id).toBe(apiRef.current.listId);
    fireEvent.mouseDown(list.current);
    expect(apiRef.current.isOpen).toBe(true);
    press(input.current, 'ArrowDown');
    expect(apiRef.current.highlightedIndex).toBe(0);
    act(() => apiRef.current.close());
    expect(apiRef.current.highlightedIndex).toBe(-1);
    expect(list.current).toBeNull();
    expect(apiRef.current.contentRef.current).toBeNull();
    act(() => apiRef.current.clearValue());
    flushTransitions();
    expect(apiRef.current.value).toBeNull();
    expect(apiRef.current.inputValue).toBe('');
    expect(input.current).toHaveFocus();
    expect(onChange.mock.calls).toEqual([[null]]);
    expect(onInputChange.mock.calls).toEqual([['']]);
  });

  it('respects canceled input events and keeps generated IDs local to each instance', () => {
    const cancel = jest.fn((event) => event.preventDefault());
    render(
      <>
        <BareAutocomplete items={items} inputProps={{ onKeyDown: cancel }} />
        <BareAutocomplete items={items} />
      </>,
    );
    const [first, second] = screen.getAllByRole('combobox');
    press(first, 'ArrowDown');
    expect(cancel).toHaveBeenCalledTimes(1);
    expect(first).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(first);
    press(second, 'ArrowDown');
    const [firstList, secondList] = screen.getAllByRole('listbox');
    expect(firstList.id).not.toBe(secondList.id);
    expect(first).toHaveAttribute('aria-controls', firstList.id);
    expect(second).toHaveAttribute('aria-controls', secondList.id);
    expect(secondList).toContainElement(document.getElementById(second.getAttribute('aria-activedescendant')));
  });
});
