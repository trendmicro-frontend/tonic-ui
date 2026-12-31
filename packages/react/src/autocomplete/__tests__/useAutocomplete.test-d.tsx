import { useAutocomplete } from '@tonic-ui/react';
import React, { createRef } from 'react';

const items = [
  { id: 1, title: 'Apple' },
  { id: 2, title: 'Apricot', props: { disabled: true } },
];

const Example = () => {
  const api = useAutocomplete({
    items,
    defaultValue: items[0],
    autoHighlight: true,
    selectOnFocus: true,
    closeBehavior: 'keep',
    getItemLabel: (item) => item.title,
    filterItems: (options, { inputValue, getItemLabel }) => (
      options.filter((option) => getItemLabel(option).startsWith(inputValue))
    ),
    onChange: (item) => {
      item?.id.toFixed();
      // @ts-expect-error The item type comes from items.
      item?.label.toUpperCase();
    },
    onInputChange: (text) => {
      text.trim();
      // @ts-expect-error Input changes provide text, not an item.
      text.id.toFixed();
    },
    onHighlightChange: ({ item, index, reason }) => {
      item?.title.toUpperCase();
      index.toFixed();
      // @ts-expect-error Highlight sources are keyboard and mouse only.
      return reason === 'focus';
    },
  });

  api.anchorRef.current?.focus();
  api.contentRef.current?.scrollIntoView();
  api.value?.id.toFixed();
  api.inputValue.trim();
  api.highlightedIndex.toFixed();
  api.listId?.toUpperCase();

  // @ts-expect-error Item getters need the item as well as its filtered index.
  api.getItemProps({ index: 0 });
  // @ts-expect-error The item must match the inferred object type.
  api.getItemProps({ index: 0, item: 'Apple' });
  // @ts-expect-error The input ref must point to an input.
  api.getInputProps({ ref: createRef<HTMLDivElement>() });
  // @ts-expect-error The list ref must point to a div.
  api.getListProps({ ref: createRef<HTMLButtonElement>() });
  // @ts-expect-error The anchor ref must point to a div.
  api.getRootProps({ ref: createRef<HTMLButtonElement>() });

  return (
    <div {...api.getRootProps({ ref: createRef<HTMLDivElement>() })}>
      <input {...api.getInputProps({ ref: createRef<HTMLInputElement>(), onFocus: (event) => event.currentTarget.select() })} />
      <button type="button" onClick={api.open}>Open</button>
      <button type="button" onClick={api.close}>Close</button>
      <button type="button" onClick={api.clearValue}>Clear</button>
      {api.isOpen ? (
        <div {...api.getListProps({ ref: createRef<HTMLDivElement>() })}>
          {api.filteredItems.map((item, index) => (
            <div key={item.id} {...api.getItemProps({ item, index })}>{item.title}</div>
          ))}
        </div>
      ) : null}
    </div>
  );
};

<Example />;

const StringOptions = () => {
  const api = useAutocomplete({ items: ['Apple'], value: null, inputValue: 'ap' });
  api.filteredItems[0].toUpperCase();
  // @ts-expect-error Items are required.
  useAutocomplete({});
  // @ts-expect-error A dismissal policy must be restore, clear or keep.
  useAutocomplete({ items, closeBehavior: 'ignore' });
  // @ts-expect-error Input text must be a string.
  useAutocomplete({ items, inputValue: 1 });
  return <input {...api.getInputProps()} />;
};

<StringOptions />;
