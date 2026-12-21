import fs from 'node:fs';
import path from 'node:path';

// GitHub Pages redirects `/route` to `/route/` when the directory has an
// `index.html`. Match that behavior so the preview serves the same canonical
// URLs as the deployed export and returns 404 for routes that do not exist.
const redirectDirectoryToTrailingSlash = () => ({
  name: 'redirect-directory-to-trailing-slash',
  configurePreviewServer(server) {
    const { base, build, root } = server.config;
    const outDir = path.resolve(root, build.outDir);

    server.middlewares.use((req, res, next) => {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        next();
        return;
      }

      const { pathname, search } = new URL(req.url, 'http://localhost');
      if (!pathname.startsWith(base) || pathname.endsWith('/')) {
        next();
        return;
      }

      const relativePath = decodeURIComponent(pathname.slice(base.length));
      const indexFile = path.resolve(outDir, relativePath, 'index.html');
      if (indexFile.startsWith(`${outDir}${path.sep}`) && fs.existsSync(indexFile)) {
        res.statusCode = 301;
        res.setHeader('Location', `${pathname}/${search}`);
        res.end();
        return;
      }

      next();
    });
  },
});

export default {
  appType: 'mpa',
  plugins: [redirectDirectoryToTrailingSlash()],
};
