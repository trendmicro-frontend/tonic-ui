import { randomBytes } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import mdxPlugin from '@next/mdx';
import dotenv from 'dotenv-flow';
import { h } from 'hastscript';

dotenv.config();

// Load version configuration
const versionConfig = await import('../../tonic-ui-version.config.js').then(m => m.default);

// Build per-version environment variables for explicit Next.js inlining.
// Next.js only inlines statically-referenced process.env.FOO; dynamic key access
// (process.env[computedKey]) stays empty in the browser bundle unless each var is
// enumerated here explicitly.
const buildVersionEnvVars = () => {
  const envVars = {};
  versionConfig.versions.forEach(({ label }) => {
    const prefix = `TONIC_UI_${label.toUpperCase()}`;
    envVars[`${prefix}_BRANCH`] = process.env[`${prefix}_BRANCH`];
    envVars[`${prefix}_CHANGELOG`] = process.env[`${prefix}_CHANGELOG`];
    envVars[`${prefix}_DOCUMENTATION`] = process.env[`${prefix}_DOCUMENTATION`];
    envVars[`${prefix}_LABEL`] = process.env[`${prefix}_LABEL`];
    envVars[`${prefix}_SOURCE_URL`] = process.env[`${prefix}_SOURCE_URL`];
  });
  return envVars;
};

const withMDX = mdxPlugin({
  extension: /\.mdx?$/,
  options: {
    providerImportSource: '@mdx-js/react',
    remarkPlugins: [
      // @next/mdx resolves strings with require.resolve; remark-emoji only exports for import.
      fileURLToPath(import.meta.resolve('remark-emoji')),
      'remark-frontmatter',
      'remark-gfm',
      'remark-images',
      path.resolve(import.meta.dirname, 'scripts/mdx/remark-render.mjs'),
      'remark-mdx-code-meta',
    ],
    rehypePlugins: [
      path.resolve(import.meta.dirname, 'scripts/mdx/rehype-main-content.mjs'),
      'rehype-slug',
      [
        'rehype-autolink-headings',
        {
          behavior: 'append',
          content: [h('svg', [h('use', { 'xlink:href': '#anchor-link-icon' })])],
          properties: {
            ariaHidden: true,
            className: 'anchor-link',
            tabIndex: -1,
          },
          test: ['h2', 'h3', 'h4', 'h5', 'h6'],
        },
      ],
    ],
  }
});

export default withMDX({
  turbopack: {
    root: path.resolve(import.meta.dirname, '../..'),
    rules: {
      '*.js': { condition: { query: '?raw' }, type: 'text' },
      '*.svg': [
        { condition: { query: '?url' }, type: 'asset' },
        { condition: { not: { query: '?url' } }, loaders: ['@svgr/webpack'], as: '*.js' },
      ],
    },
  },
  env: {
    // CI
    CI_COMMIT: process.env.CI_COMMIT,
    CI_PULL_REQUEST_NUMBER: process.env.CI_PULL_REQUEST_NUMBER,
    // Content Security Policy
    NONCE: randomBytes(16).toString('base64'),
    // Matomo
    MATOMO_URL: process.env.MATOMO_URL,
    MATOMO_CONTAINER_ID: process.env.MATOMO_CONTAINER_ID,
    // common
    TONIC_UI_REACT_DOCS_BASE_PATH: process.env.TONIC_UI_REACT_DOCS_BASE_PATH,
    TONIC_UI_REACT_DOCS_URL: process.env.TONIC_UI_REACT_DOCS_URL,
    TONIC_UI_REACT_DOCS_VERSION: process.env.TONIC_UI_REACT_DOCS_VERSION,
    TONIC_UI_REACT_PACKAGE_VERSION: process.env.TONIC_UI_REACT_PACKAGE_VERSION,
    TONIC_UI_REPO_ROOT: process.env.TONIC_UI_REPO_ROOT,
    TONIC_UI_VERSION_LABELS: process.env.TONIC_UI_VERSION_LABELS,
    // Space-separated prerelease labels baked from version config.
    // A single literal key that Next.js can inline — avoids dynamic process.env[computedKey] access.
    TONIC_UI_PRERELEASE_LABELS: versionConfig.versions.filter(v => v.prerelease).map(v => v.label).join(' '),
    // Per-version variables (dynamically generated from tonic-ui-version.config.js)
    ...buildVersionEnvVars(),
  },
  basePath: process.env.TONIC_UI_REACT_DOCS_BASE_PATH,
  distDir: process.env.TONIC_UI_REACT_DOCS_DIST_DIR || (process.env.NODE_ENV === 'production' ? 'dist' : '.next'),
  output: process.env.NODE_ENV === 'production' ? 'export' : 'standalone',
  pageExtensions: ['page.js', 'page.mdx'],
  trailingSlash: true,
});
