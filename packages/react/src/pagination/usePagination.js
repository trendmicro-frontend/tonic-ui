import { callEventHandlers } from '@tonic-ui/utils';
import { useState } from 'react';
import getPaginationItemAttributes from './getPaginationItemAttributes';

/**
 * @typedef {Object} PaginationItem
 * @property {'page' | 'first' | 'last' | 'previous' | 'next' | 'start-ellipsis' | 'end-ellipsis'} type - The kind of control, not an HTML button type.
 * @property {number} page - The target page, including the jump target for an ellipsis.
 * @property {boolean} disabled - Whether the control is disabled.
 * @property {boolean} selected - Whether this is the current page button.
 */

/**
 * @typedef {Object} UsePaginationProps
 * @property {number} [boundaryCount=1] - Number of pages to show at each end.
 * @property {number} [count=1] - Total number of pages.
 * @property {number} [defaultPage=1] - Initial page in uncontrolled mode.
 * @property {boolean} [disabled=false] - Disable all page changes.
 * @property {(page: number) => void} [onChange] - Called when a different page is requested.
 * @property {number} [page] - Current page in controlled mode.
 * @property {number} [siblingCount=1] - Number of pages to show on each side of the current page.
 * @property {{ first?: boolean; previous?: boolean; next?: boolean; last?: boolean }} [slot] - Which navigation controls to show.
 */

/**
 * @typedef {Object} UsePaginationReturn
 * @property {PaginationItem[]} items - Ordered control descriptors without event handlers.
 * @property {number} page - Current page, or zero if there are no pages.
 * @property {(page: number) => void} setPage - Request a page in the range from 1 to count.
 * @property {(props?: React.ComponentPropsWithRef<'nav'>) => React.ComponentPropsWithRef<'nav'>} getRootProps - Props for the navigation landmark.
 * @property {(props: { item: PaginationItem } & Omit<React.ComponentPropsWithRef<'button'>, 'type'>) => React.ComponentPropsWithRef<'button'>} getItemProps - Props for a native button. Cancel navigation with preventDefault().
 */

const normalizeRangeCount = value => Number.isFinite(value) ? Math.max(0, Math.trunc(value)) : 1;

const getRootProps = (props = {}) => ({
  role: 'navigation',
  'aria-label': 'Pagination',
  ...props,
});

/**
 * @param {UsePaginationProps} [props] - Pagination options.
 * @returns {UsePaginationReturn} Page state, controls and prop getters.
 */
const usePagination = (props = {}) => {
  const {
    boundaryCount: boundaryCountProp,
    count: countProp = 1,
    defaultPage = 1,
    disabled = false,
    onChange,
    page: pageProp,
    siblingCount: siblingCountProp,
    slot = {},
  } = props;
  const count = Number.isSafeInteger(countProp) && countProp > 0 ? countProp : 0;
  const boundaryCount = normalizeRangeCount(boundaryCountProp);
  const siblingCount = normalizeRangeCount(siblingCountProp);
  const [uncontrolledPage, setUncontrolledPage] = useState(defaultPage);
  const requestedPage = pageProp ?? uncontrolledPage;
  const page = Math.min(count, Number.isInteger(requestedPage) ? Math.max(1, requestedPage) : 1);

  const setPage = (nextPage) => {
    if (disabled || !Number.isInteger(nextPage) || nextPage < 1 || nextPage > count || nextPage === page) {
      return;
    }
    if (pageProp === undefined) {
      setUncontrolledPage(nextPage);
    }
    onChange?.(nextPage);
  };

  const getItemProps = ({ item, onClick, ...buttonProps }) => {
    const isDisabled = disabled || item.disabled || !!buttonProps.disabled;
    return {
      ...buttonProps,
      ...getPaginationItemAttributes(item, buttonProps['aria-label']),
      type: 'button',
      disabled: isDisabled,
      onClick: isDisabled ? undefined : callEventHandlers(onClick, () => setPage(item.page)),
    };
  };

  /** @type {PaginationItem[]} */
  const items = [];
  if (count > 0) {
    const addControl = (type, target) => {
      items.push({ type, page: target, disabled: disabled || target === page, selected: false });
    };
    const addPages = (start, end) => {
      for (let value = start; value <= end; value++) {
        items.push({ type: 'page', page: value, disabled, selected: value === page });
      }
    };

    if (slot.first) {
      addControl('first', 1);
    }
    if (slot.previous !== false) {
      addControl('previous', Math.max(1, page - 1));
    }

    // Keep the window full near either edge. A one-page gap needs no ellipsis.
    const windowSize = siblingCount * 2 + 1;
    if (count <= boundaryCount * 2 + windowSize + 2) {
      addPages(1, count);
    } else {
      const start = Math.max(boundaryCount + 2, Math.min(page - siblingCount, count - boundaryCount - windowSize));
      const end = start + windowSize - 1;
      addPages(1, boundaryCount);
      if (start === boundaryCount + 2) {
        addPages(start - 1, start - 1);
      } else {
        addControl('start-ellipsis', Math.max(1, start - siblingCount - 1));
      }
      addPages(start, end);
      if (end === count - boundaryCount - 1) {
        addPages(end + 1, end + 1);
      } else {
        addControl('end-ellipsis', Math.min(count, end + siblingCount + 1));
      }
      addPages(count - boundaryCount + 1, count);
    }

    if (slot.next !== false) {
      addControl('next', Math.min(count, page + 1));
    }
    if (slot.last) {
      addControl('last', count);
    }
  }

  return { items, page, setPage, getRootProps, getItemProps };
};

export default usePagination;
