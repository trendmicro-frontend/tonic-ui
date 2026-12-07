// Local runtime entry files. The package specifiers and import boundary
// predicates are defined by the manifest helpers used by the build.
export {
  isReact,
  isTonicUI,
  runtimeSpecifiers,
  specifiersMap,
} from './scripts/manifest.mjs';

// Keys are bundle names; each bundle is one Vite build of one entry file.
//
// Each public group has one local file. The React DOM bundle keeps `react`
// external so it uses the selected React instance (CDN or local).
export const localEntries = {
  // Serves `react` and the JSX runtimes.
  react: { specifier: 'react', file: 'entries/react.js' },
  // Serves `react-dom` and `react-dom/client`.
  'react-dom': { specifier: 'react-dom', file: 'entries/react-dom.js' },
  // The @tonic-ui/react package closure, minus the React family, is one file.
  '@tonic-ui/react': { specifier: '@tonic-ui/react', file: 'entries/@tonic-ui/react.js' },
};
