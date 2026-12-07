import parseChangeset from '@changesets/parse';

const marker = '<!-- tonic-ui-changeset-report -->';
const escape = value => String(value).replace(/[&<>|`\r\n]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '|': '&#124;', '`': '&#96;', '\r': ' ', '\n': ' ' })[char]);

export async function updateChangesetComment({ github, context }) {
  const { owner, repo } = context.repo;
  const pr = context.payload.pull_request;
  const pull_number = pr.number;
  const files = await github.paginate(github.rest.pulls.listFiles, { owner, repo, pull_number, per_page: 100 });
  const deletedManifests = new Set(files.filter(file => file.status === 'removed' && /^packages\/[^/]+\/package\.json$/.test(file.filename)).map(file => file.filename.split('/')[1]));
  const packages = new Set(files.map(file => /^packages\/([^/]+)\//.exec(file.filename)?.[1]).filter(name => name && !deletedManifests.has(name)));
  const read = async path => {
    const response = await github.rest.repos.getContent({ owner, repo, path, ref: pr.head.sha });
    if (response.data.type !== 'file' || response.data.encoding !== 'base64') {
      throw new Error(`Cannot read file: ${path}`);
    }
    return Buffer.from(response.data.content, 'base64').toString('utf8');
  };
  const names = [];
  for (const name of packages) {
    const pkg = JSON.parse(await read(`packages/${name}/package.json`));
    if (!pkg.private) {
      names.push(pkg.name);
    }
  }
  if (!names.length) {
    return 'unchanged';
  }
  const changesets = [];
  for (const file of files) {
    if (file.status !== 'removed' && /^\.changeset\/[^/]+\.md$/.test(file.filename) && file.filename !== '.changeset/README.md') {
      changesets.push({ path: file.filename, ...parseChangeset(await read(file.filename)) });
    }
  }
  const repoUrl = `${context.serverUrl}/${owner}/${repo}`;
  const template = `---\n${names.map(name => `"${name}": patch`).join('\n')}\n---\n\n${pr.title}`;
  const url = `${repoUrl}/new/${pr.head.ref.split('/').map(encodeURIComponent).join('/')}?${new URLSearchParams({ filename: `.changeset/tonic-ui-pr-${pull_number}.md`, value: template })}`;
  const lines = ['## Changeset', marker, '', `[Click here if you are a maintainer who wants to add a changeset to this PR](${url})`, '', '### Changed Packages', '', ...names.map(name => `- \`${escape(name)}\``)];
  if (changesets.length) {
    lines.push('', '### Changesets', '');
    for (const change of changesets) {
      lines.push(`- ${escape(change.summary)} in [${escape(change.path)}](${repoUrl}/blob/${pr.head.sha}/${change.path.split('/').map(encodeURIComponent).join('/')})`, '', '  Name | Type', '  :-- | :--', ...change.releases.map(release => `  ${escape(release.name)} | ${escape(release.type)}`), '');
    }
  }
  const comments = await github.paginate(github.rest.issues.listComments, { owner, repo, issue_number: pull_number, per_page: 100 });
  const existing = comments.find(comment => comment.user?.login === 'github-actions[bot]' && (comment.body?.split('\n').includes(marker) || comment.body?.startsWith('## Changeset\n')));
  const current = (await github.rest.pulls.get({ owner, repo, pull_number })).data;
  if (current.state !== 'open' || current.head.sha !== pr.head.sha || current.base.sha !== pr.base.sha) {
    return 'stale';
  }
  const body = lines.join('\n');
  if (existing) {
    await github.rest.issues.updateComment({ owner, repo, comment_id: existing.id, body });
    return 'updated';
  }
  await github.rest.issues.createComment({ owner, repo, issue_number: pull_number, body });
  return 'created';
}
