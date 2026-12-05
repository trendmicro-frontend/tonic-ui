import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const linkPattern = /\[[^\]]*\]\(([^\s)]+)\)/g;

function collectMarkdownFiles(directory, files) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const child = join(directory, entry.name);
    if (entry.isSymbolicLink()) {
      throw new Error('Skill package contains a resource symlink: ' + child);
    }
    if (entry.isDirectory()) {
      collectMarkdownFiles(child, files);
    } else if (entry.name.endsWith('.md')) {
      files.push(child);
    }
  }
}

export function markdownFiles(directory) {
  const files = [];
  collectMarkdownFiles(directory, files);
  return files;
}

export function* localMarkdownLinks(file) {
  for (const match of readFileSync(file, 'utf8').matchAll(linkPattern)) {
    const link = match[1].split('#', 1)[0];
    if (link && !/^[a-z][a-z0-9+.-]*:/i.test(link) && !link.startsWith('/')) {
      yield link;
    }
  }
}
