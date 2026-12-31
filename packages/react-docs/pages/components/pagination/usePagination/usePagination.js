import { usePagination } from '@tonic-ui/react';

const labels = {
  previous: 'Previous',
  next: 'Next',
  'start-ellipsis': '…',
  'end-ellipsis': '…',
};

const App = () => {
  const { items, page, setPage, getRootProps, getItemProps } = usePagination({ count: 20 });

  return (
    <nav {...getRootProps({ 'aria-label': 'Search results' })}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
        {items.map(item => (
          <button
            key={item.type === 'page' ? item.page : item.type}
            type="button"
            {...getItemProps({ item })}
          >
            {item.selected ? <strong>{item.page}</strong> : labels[item.type] ?? item.page}
          </button>
        ))}
      </div>
      <p>Page {page} of 20</p>
      <button type="button" disabled={page === 1} onClick={() => setPage(1)}>
        Return to page 1
      </button>
    </nav>
  );
};

export default App;
