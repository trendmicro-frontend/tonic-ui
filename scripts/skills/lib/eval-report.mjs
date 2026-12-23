import { appendFileSync, lstatSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// An eval may expose only plain text under its own evals/fixtures directory.
export function evidence(dir, paths) {
  if (!paths.length) return undefined;
  const folder = join(dir, 'evals', 'fixtures');
  if (!lstatSync(join(dir, 'evals')).isDirectory() || !lstatSync(folder).isDirectory()) {
    throw new Error('Invalid fixture directory');
  }
  return Object.fromEntries(paths.map(path => {
    if (!/^fixtures\/[\w-]+\.txt$/.test(path)) throw new Error('Invalid fixture path: ' + path);
    const file = join(dir, 'evals', path);
    const stat = lstatSync(file);
    if (!stat.isFile() || stat.size > 65536) throw new Error('Invalid or oversized fixture: ' + path);
    return [path, readFileSync(file, 'utf8')];
  }));
}

// Accept both the original JSON report and append-only progress logs.
export function failedCases(path, mode) {
  const text = readFileSync(path, 'utf8').trim();
  let report;
  try {
    report = JSON.parse(text);
  } catch {
    const [header, ...results] = text.split('\n').map(line => JSON.parse(line));
    report = { ...header, results };
  }
  if (report.mode !== mode || report.dryRun || !Array.isArray(report.results)) {
    throw new Error('Expected a live report for mode ' + mode);
  }
  const failed = new Set();
  for (const row of report.results) {
    if (!row.skill || !row.case || typeof row.current?.pass !== 'boolean') throw new Error('Invalid result row');
    if (!row.current.pass) failed.add(row.skill + '/' + row.case);
  }
  return failed;
}

export function progress(path, report) {
  if (!path) return () => {};
  const { results, ...header } = report;
  writeFileSync(path, JSON.stringify(header) + '\n', { flag: 'wx', mode: 0o600 });
  return row => appendFileSync(path, JSON.stringify(row) + '\n');
}
