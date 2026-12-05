#!/usr/bin/env node
import { parseArgs } from 'node:util';
import { updateChangesetComment } from '../index.mjs';

const { values } = parseArgs({ options: { owner: { type: 'string' }, repo: { type: 'string' }, 'issue-number': { type: 'string' }, token: { type: 'string' }, 'api-url': { type: 'string', default: 'https://api.github.com' } } });
const token = values.token || process.env.GH_TOKEN || process.env.GITHUB_TOKEN;
if (!values.owner || !values.repo || !/^\d+$/.test(values['issue-number'] || '') || !token) {
  throw new Error('Usage: cli.mjs --owner <owner> --repo <repo> --issue-number <number>; provide GH_TOKEN or --token');
}
const root = `${values['api-url'].replace(/\/$/, '')}/repos/${encodeURIComponent(values.owner)}/${encodeURIComponent(values.repo)}`;
const number = Number(values['issue-number']);
async function request(path, options = {}) {
  const response = await fetch(root + path, { ...options, headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' } });
  if (!response.ok) {
    throw new Error(`GitHub API ${response.status}: ${path}`);
  }
  return { data: await response.json() };
}
const github = {
  rest: {
    pulls: { get: () => request(`/pulls/${number}`), listFiles: ({ page, per_page }) => request(`/pulls/${number}/files?per_page=${per_page}&page=${page}`) },
    repos: { getContent: ({ path, ref }) => request(`/contents/${path.split('/').map(encodeURIComponent).join('/')}?ref=${encodeURIComponent(ref)}`) },
    issues: {
      listComments: ({ page, per_page }) => request(`/issues/${number}/comments?per_page=${per_page}&page=${page}`),
      createComment: ({ body }) => request(`/issues/${number}/comments`, { method: 'POST', body: JSON.stringify({ body }) }),
      updateComment: ({ comment_id, body }) => request(`/issues/comments/${comment_id}`, { method: 'PATCH', body: JSON.stringify({ body }) }),
    },
  },
  paginate: async (method, options) => {
    const result = [];
    for (let page = 1; ; page += 1) {
      const { data } = await method({ ...options, page });
      result.push(...data);
      if (data.length < options.per_page) {
        return result;
      }
    }
  },
};
const pr = (await github.rest.pulls.get()).data;
if (pr.head.repo?.full_name !== `${values.owner}/${values.repo}`) {
  throw new Error('Changeset comments require a same-repository pull request');
}
const context = { repo: { owner: values.owner, repo: values.repo }, payload: { pull_request: pr }, serverUrl: 'https://github.com' };
console.log(await updateChangesetComment({ github, context }));
