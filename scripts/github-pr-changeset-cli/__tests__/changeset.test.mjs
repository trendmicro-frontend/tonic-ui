import assert from 'node:assert/strict';
import test from 'node:test';
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';
import { updateChangesetComment } from '../index.mjs';

const context = { repo: { owner: 'acme', repo: 'repo' }, payload: { pull_request: { number: 7, title: 'Improve widget', head: { sha: 'abc123', ref: 'feature/topic', repo: { full_name: 'acme/repo' } }, base: { sha: 'base' } } }, serverUrl: 'https://github.com' };
function fixture({ files = [], comments = [], contents = {}, head = 'abc123', error } = {}) {
  const changes = [];
  const reads = [];
  const listFiles = () => {};
  const listComments = () => {};
  const github = { rest: { pulls: { listFiles, get: async () => ({ data: { state: 'open', head: { sha: head }, base: { sha: 'base' } } }) }, repos: { getContent: async ({ path, ref }) => {
    reads.push({ path, ref });
    if (error) throw new Error('API unavailable');
    assert.ok(Object.hasOwn(contents, path), path);
    return { data: { type: 'file', encoding: 'base64', content: Buffer.from(contents[path]).toString('base64') } };
  } }, issues: { listComments, createComment: async ({ body }) => changes.push({ type: 'create', body }), updateComment: async ({ comment_id, body }) => changes.push({ type: 'update', comment_id, body }) } }, paginate: async (method, options) => {
    assert.equal(options.per_page, 100);
    return method === listFiles ? files : comments;
  } };
  return { github, changes, reads };
}

test('uses paginated PR files and immutable SHA, and updates only the bot comment', async () => {
  const files = [...Array.from({ length: 105 }, (_, n) => ({ filename: `docs/${n}.md`, status: 'modified' })), { filename: 'packages/react/src/index.js', status: 'modified' }, { filename: '.changeset/feature.md', status: 'added' }];
  const data = { 'packages/react/package.json': JSON.stringify({ name: '@tonic-ui/react' }), '.changeset/feature.md': '---\n"@tonic-ui/react": minor\n---\n\nNew widget\n' };
  const f = fixture({ files, contents: data, comments: [{ id: 1, user: { login: 'person' }, body: '## Changeset\nuser' }, { id: 2, user: { login: 'github-actions[bot]' }, body: '## Changeset\nold' }] });
  assert.equal(await updateChangesetComment({ github: f.github, context }), 'updated');
  assert.equal(f.changes[0].comment_id, 2);
  assert.match(f.changes[0].body, /@tonic-ui\/react/);
  assert.match(f.changes[0].body, /New widget/);
  assert.match(f.changes[0].body, /minor/);
  assert.match(f.changes[0].body, /tonic-ui-pr-7\.md/);
  assert.ok(f.reads.every(({ ref }) => ref === 'abc123'));
});

test('does not comment for private or deleted package changes', async () => {
  const f = fixture({ files: [{ filename: 'packages/private/src/index.js', status: 'modified' }, { filename: 'packages/removed/package.json', status: 'removed' }], contents: { 'packages/private/package.json': '{"name":"private","private":true}' } });
  assert.equal(await updateChangesetComment({ github: f.github, context }), 'unchanged');
  assert.deepEqual(f.changes, []);
});

test('does not publish stale PR data and propagates API errors', async () => {
  const f = fixture({ files: [{ filename: 'packages/react/index.js', status: 'modified' }], contents: { 'packages/react/package.json': '{"name":"@tonic-ui/react"}' }, head: 'new' });
  assert.equal(await updateChangesetComment({ github: f.github, context }), 'stale');
  assert.deepEqual(f.changes, []);
  const bad = fixture({ files: [{ filename: 'packages/react/index.js', status: 'modified' }], error: true });
  await assert.rejects(updateChangesetComment({ github: bad.github, context }), /API unavailable/);
});

test('standalone CLI retrieves PR data and publishes a changeset comment', async () => {
  const requests = [];
  const pr = { ...context.payload.pull_request, state: 'open' };
  const server = createServer(async (req, res) => {
    let body = '';
    for await (const chunk of req) {
      body += chunk;
    }
    requests.push({ url: req.url, method: req.method, body });
    res.setHeader('content-type', 'application/json');
    if (req.url === '/repos/acme/repo/pulls/7') {
      res.end(JSON.stringify(pr));
    } else if (req.url.startsWith('/repos/acme/repo/pulls/7/files?')) {
      res.end(JSON.stringify([{ filename: 'packages/react/index.js', status: 'modified' }]));
    } else if (req.url === '/repos/acme/repo/contents/packages/react/package.json?ref=abc123') {
      res.end(JSON.stringify({ type: 'file', encoding: 'base64', content: Buffer.from('{"name":"@tonic-ui/react"}').toString('base64') }));
    } else if (req.method === 'GET' && req.url.startsWith('/repos/acme/repo/issues/7/comments?')) {
      res.end('[]');
    } else if (req.method === 'POST' && req.url === '/repos/acme/repo/issues/7/comments') {
      res.end('{}');
    } else {
      res.statusCode = 404;
      res.end('{}');
    }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  try {
    const cli = fileURLToPath(new URL('../bin/cli.mjs', import.meta.url));
    const child = spawn(process.execPath, [cli, '--owner', 'acme', '--repo', 'repo', '--issue-number', '7', '--api-url', `http://127.0.0.1:${server.address().port}`], { env: { ...process.env, GH_TOKEN: 'test' }, stdio: ['ignore', 'pipe', 'pipe'] });
    let output = '';
    child.stderr.on('data', chunk => { output += chunk; });
    const exit = await new Promise((resolve, reject) => { child.once('error', reject); child.once('close', resolve); });
    assert.equal(exit, 0, output);
    const post = requests.find(item => item.method === 'POST');
    assert.ok(JSON.parse(post.body).body.includes('@tonic-ui/react'));
  } finally {
    await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
  }
});
