import { usePagination } from '@tonic-ui/react';

function UsePaginationExample() {
  // With options
  const pagination = usePagination({
    count: 10,
    page: 1,
    boundaryCount: 2,
    siblingCount: 1,
    disabled: false,
    onChange: (page) => { /* noop */ },
    slot: { first: true, previous: true, next: true, last: true },
  });

  // Access items array
  const items = pagination.items;

  // Access item properties
  const firstItem = items[0];
  if (firstItem) {
    const type = firstItem.type;
    const page = firstItem.page;
    const disabled = firstItem.disabled;
    const selected = firstItem.selected;

    pagination.setPage(firstItem.page);
    pagination.page.toFixed();
    pagination.getRootProps({ 'aria-label': 'Search results' });
    pagination.getItemProps({
      item: firstItem,
      onClick: event => event.currentTarget.focus(),
    });
    // @ts-expect-error Descriptors have no DOM handlers.
    firstItem.onClick();
    // @ts-expect-error Page numbers are numeric.
    pagination.setPage('2');
    // @ts-expect-error The getter owns the native button type.
    pagination.getItemProps({ item: firstItem, type: 'submit' });
  }

  return null;
}

function UsePaginationDefaults() {
  // Without options (all defaults)
  const pagination = usePagination();
  const items = pagination.items;

  return null;
}
