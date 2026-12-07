// One local module serves React and its JSX runtimes.
//
// `Fragment` intentionally comes from `react` (the identical binding that
// `react/jsx-runtime` re-exports); a star export from `react/jsx-runtime`
// would make the name ambiguous and drop it.
export * from 'react';
export { default } from 'react';
export { jsx, jsxs } from 'react/jsx-runtime';
export { jsxDEV } from 'react/jsx-dev-runtime';
