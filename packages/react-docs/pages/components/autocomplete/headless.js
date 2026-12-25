import { useAutocomplete } from '@tonic-ui/react';

const items = [
  { label: 'Paris' },
  { label: 'Prague', props: { disabled: true } },
  { label: 'Porto' },
  { label: 'Rome' },
];

const App = () => {
  const {
    filteredItems,
    getInputProps,
    getItemProps,
    getListProps,
    getRootProps,
    highlightedIndex,
    isOpen,
  } = useAutocomplete({ items, autoHighlight: true });

  return (
    <div {...getRootProps()}>
      <label>
        Destination{' '}
        <input {...getInputProps({ placeholder: 'Search cities' })} />
      </label>
      {!!isOpen && (
        <div {...getListProps({ 'aria-label': 'Destinations' })}>
          {filteredItems.map((item, index) => (
            <div
              key={item.label}
              {...getItemProps({ index, item })}
              style={{
                cursor: item.props?.disabled ? 'not-allowed' : 'pointer',
                outline: index === highlightedIndex ? '2px solid currentColor' : undefined,
                padding: '0.25em 0.5em',
              }}
            >
              {item.label}{item.props?.disabled ? ' (unavailable)' : ''}
            </div>
          ))}
        </div>
      )}
      {!!isOpen && filteredItems.length === 0 && <div role="status">No cities found</div>}
    </div>
  );
};

export default App;
