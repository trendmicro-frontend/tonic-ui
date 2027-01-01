import fs from 'node:fs';
import path from 'node:path';
import * as acorn from 'acorn';
import { ensureString } from 'ensure-type';
import { mdxJsx } from 'micromark-extension-mdx-jsx';
import { fromMarkdown } from 'mdast-util-from-markdown';
import { mdxJsxFromMarkdown } from 'mdast-util-mdx-jsx';
import { visit } from 'unist-util-visit';

const getIsDirectory = x => fs.existsSync(x) && fs.lstatSync(x).isDirectory();

const mapMarkdownToSyntaxTree = (markdown) => {
  const tree = fromMarkdown(markdown.trim(), {
    // https://github.com/syntax-tree/mdast-util-from-markdown#options
    extensions: [mdxJsx({
      // https://github.com/micromark/micromark-extension-mdx-jsx#mdxjsxoptions
      acorn,
      addResult: true, // add `estree` fields to tokens with results from acorn
    })],
    mdastExtensions: [mdxJsxFromMarkdown()]
  });
  return tree;
};

/**
 * Transforms
 *
 * ```
 * import Component from '../../components/Component';
 * ```
 *
 * into
 *
 * ```
 * import Component from '@/components/Component';
 * ```
 */
const transformRelativeImportsToAbsoluteImports = (content, options) => {
  const {
    rootdir,
    filedir,
  } = options;

  const reImportStatement = /^import\s'([^']+)'|import\s[\s\S]*?\sfrom\s+'([^']+)'/gm;
  const reRelativeImport = /(?<importPath>^\..*)/;

  content = content.replaceAll(reImportStatement, (match, p1, p2) => {
    const p = p2 ?? p1;
    const relativeImportMatch = p.match(reRelativeImport);
    if (relativeImportMatch) {
      return match.replace(p, '@/' + path.relative(rootdir, path.resolve(filedir, relativeImportMatch.groups.importPath)));
    }

    return match;
  });

  return content;
};

// @ref: https://github.com/mui/material-ui/blob/master/docs/src/modules/sandbox/Dependencies.ts
const extractLocalImportFiles = (content, options) => {
  const files = {};

  const reImportStatement = /^import\s'([^']+)'|import\s[\s\S]*?\sfrom\s+'([^']+)'/gm;
  let r = null;

  while ((r = reImportStatement.exec(content))) {
    const fullName = ensureString(r[2] ?? r[1]);
    const localImportMatch = fullName.match(/^@\/(?<importPath>.*)/);
    if (localImportMatch !== null) {
      const { rootdir } = options;

      const filepath = (() => {
        const importPath = localImportMatch.groups.importPath;
        const isDirectory = getIsDirectory(path.resolve(rootdir, importPath));
        if (isDirectory) {
          return path.resolve(rootdir, importPath, 'index.js');
        }
        if (path.extname(importPath) === '') {
          return path.resolve(rootdir, importPath + '.js');
        }
        return path.resolve(rootdir, importPath);
      })();
      const filedir = path.dirname(filepath);

      const file = path.relative(rootdir, filepath);
      files[`src/${file}`] = transformRelativeImportsToAbsoluteImports(fs.readFileSync(filepath, 'utf8').trim(), { rootdir, filedir });
      Object.assign(files, extractLocalImportFiles(files[`src/${file}`], { rootdir }));
    }
  }

  return files;
};

export default function remarkRender() {
  return (tree, file) => {
    const rootdir = path.resolve(import.meta.dirname, '../..');

    let renderExpressionCount = 0;

    visit(tree, 'mdxFlowExpression', function (node, index) {
      /*
       * This plugin will transform the code
       *
       * ```mdx
       * {render('./MyComponent')}
       * ```
       *
       * into the following statement
       *
       * ```mdx
       * import DemoComponent$1 from './MyComponent';
       *
       * <Demo
       *   component={DemoComponent$1}
       *   file={{ data, path }}
       *   sandbox={{ files, raw, title }}
       * />
       * ```
       */
      const re = new RegExp(/render\(['"]([^'"]+)['"](?:,\s*({.*}))?\)/);
      const results = node.value.match(re);
      if (!results) {
        return;
      }

      let newNode = null;

      const importName = `DemoComponent$${index}`;
      const importPath = results[1];
      const renderOptionExpression = ensureString(results[2]) || '{}';

      newNode = {
        type: 'mdxjsEsm',
        value: `import ${importName} from '${importPath}'`,
      };
      newNode.data = {
        estree: acorn.parse(newNode.value, {
          ecmaVersion: '2020',
          sourceType: 'module',
        }),
      };
      tree.children.unshift(newNode);

      renderExpressionCount++;

      const filepath = (() => {
        const filedir = path.dirname(file.path);
        const isDirectory = getIsDirectory(path.resolve(filedir, importPath));
        if (isDirectory) {
          return path.resolve(filedir, importPath, 'index.js');
        }
        if (path.extname(importPath) === '') {
          return path.resolve(filedir, importPath + '.js');
        }
        return path.resolve(filedir, importPath);
      })();
      const filedir = path.dirname(filepath);

      const data = fs.readFileSync(filepath, 'utf8').trim();
      const sandbox = {};
      sandbox.raw = transformRelativeImportsToAbsoluteImports(data, { rootdir, filedir });
      sandbox.files = extractLocalImportFiles(sandbox.raw, { rootdir });
      sandbox.title = 'Tonic UI';

      newNode = mapMarkdownToSyntaxTree(`
        <Demo
          {...${renderOptionExpression}}
          component={${importName}}
          file={{
            data: ${JSON.stringify(data)},
            path: ${JSON.stringify(path.relative(rootdir, file.path))},
          }}
          sandbox={{
            files: ${JSON.stringify(sandbox.files)},
            raw: ${JSON.stringify(sandbox.raw)},
            title: ${JSON.stringify(sandbox.title)},
          }}
        />
      `).children[0];

      Object.keys(node).forEach(key => {
        node[key] = undefined;
        delete node[key];
      });

      node.type = newNode.type;
      node.name = newNode.name;
      node.attributes = newNode.attributes;
      node.children = newNode.children;
    });

    if (renderExpressionCount > 0) {
      // Insert `import Demo from '../../components/Demo';` to the top of the MDX document
      // const relativePath = path.relative(path.dirname(file.path), rootdir);
      const newNode = {
        type: 'mdxjsEsm',
        value: 'import Demo from "@/components/Demo";',
      };
      newNode.data = {
        estree: acorn.parse(newNode.value, {
          ecmaVersion: '2020',
          sourceType: 'module',
        }),
      };
      tree.children.unshift(newNode);
    }
  };
}
