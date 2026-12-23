import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { evidence } from '../lib/eval-report.mjs';
import { instructions, matchSkillPath, run } from '../eval-skills.mjs';
import { clientRequest, evaluate } from '../lib/evaluate.mjs';

const item = { skill: 'writing', prompt: 'Rewrite the warning.', expected_output: 'Keep the condition first.' };

test('matches Windows working tree paths and Git paths to the same skill documents', () => {
  for (const file of ['SKILL.md', 'references/nested/guide.md']) {
    const path = 'internal/skills/writing/' + file;
    for (const input of [path, path.replaceAll('/', '\\')]) {
      assert.deepEqual(matchSkillPath(input).slice(1), ['writing', file]);
    }
  }
  assert.equal(matchSkillPath('internal/skills/writing/evals/evals.json'), null);
});

test('candidate prompts include only the linked sibling reference from their own revision', () => {
  const snapshot = text => new Map([
    ['writing', { 'SKILL.md': '[API](../rules/references/api.md)' }],
    ['rules', { 'references/api.md': text, 'references/other.md': 'unrelated', 'evals/evals.json': 'secret' }],
  ]);
  for (const text of ['before', 'current']) {
    evaluate(item, instructions(snapshot(text), 'writing'), {}, (_, data) => {
      if (!data.instructions) return '{"pass":true,"reason":"ok"}';
      assert.deepEqual(Object.values(data.instructions), ['[API](../rules/references/api.md)', text]);
      return 'answer';
    });
  }
});

test('direct sibling entries stay in the snapshot without following nested links', () => {
  const link = '[Rules](../rules/SKILL.md#policy)';
  for (const revision of ['before', 'current']) {
    const entry = revision + ' [More](../other/SKILL.md)';
    const skills = new Map([
      ['writing', { 'SKILL.md': link }],
      ['rules', { 'SKILL.md': entry, 'evals/evals.json': 'private' }],
      ['other', { 'SKILL.md': 'unrelated' }],
    ]);
    assert.deepEqual(instructions(skills, 'writing'), { 'SKILL.md': link, '../rules/SKILL.md': entry });
    skills.delete('rules');
    assert.throws(() => instructions(skills, 'writing'), /Missing reference/);
  }
});

test('only the judge sees the rubric; the judge cannot replace the answer', () => {
  const inputs = [];
  const result = evaluate(item, { 'SKILL.md': 'Use direct verbs.' }, { model: 'candidate', judge: 'grader' },
    (system, data, model) => {
      inputs.push({ system, data, model });
      return inputs.length === 1 ? 'Restart.' : '{"pass":false,"reason":"Missing condition","answer":"changed"}';
    });
  assert.ok(!JSON.stringify(inputs[0]).includes(item.expected_output));
  assert.equal(inputs[0].model, 'candidate');
  assert.equal(inputs[1].model, 'grader');
  assert.deepEqual(inputs[1].data, { prompt: item.prompt, expected: item.expected_output, answer: 'Restart.' });
  assert.deepEqual(result, { answer: 'Restart.', pass: false, reason: 'Missing condition' });
});

test('malformed grades cannot count as passing responses', () => {
  for (const response of ['pass', '{"pass":"false","reason":"wrong"}', '{"pass":true}']) {
    assert.throws(() => evaluate(item, {}, {}, () => response), /judge/i);
  }
});

test('routing grades the exact skill, not a similar name or abstention', () => {
  const route = skill => evaluate(item, { writing: 'Write', rewriting: 'Rewrite' }, { routing: true },
    () => JSON.stringify({ skill }));
  assert.equal(route('writing').pass, true);
  assert.equal(route('rewriting').pass, false);
  assert.equal(route(null).pass, false);
  assert.throws(() => route(['writing']), /Invalid routing/);
});

test('preview selects one case without invoking the model; routing omits instructions and answers', () => {
  const args = ['--skill', 'technical-writing', '--case', 'conditional-instructions'];
  const preview = run([...args, '--dry-run'], assert.fail);
  assert.deepEqual(preview.results.map(row => [row.skill, row.case]), [['tonic-ui-technical-writing', 'conditional-instructions']]);
  const report = run([...args, '--mode', 'routing'], (system, data) => {
    assert.deepEqual(Object.keys(data).sort(), ['catalog', 'prompt']);
    assert.ok(data.catalog['tonic-ui-component-review']);
    assert.ok(!JSON.stringify(data).includes('expected_output'));
    return '{"skill":"tonic-ui-component-review"}';
  });
  assert.equal(report.failed, 1);
});

test('rejects an unbounded invocation and unknown filters before inference', () => {
  assert.throws(() => run([], assert.fail), /yarn eval-skills/);
  assert.throws(() => run(['--skill', '../other'], assert.fail), /Unknown skill/);
  assert.throws(() => run(['--skill', 'technical-writing', '--case', 'missing'], assert.fail), /No matching/);
});

test('client requests keep task content out of arguments and reject unknown clients', () => {
  for (const client of ['omp', 'claude', 'codex']) {
    const { args, input } = clientRequest(client, 'Grade', { prompt: '@private-task' }, 'chosen');
    assert.ok(!args.join(' ').includes('@private-task'));
    assert.ok(input.includes('@private-task'));
    assert.ok(args.includes('chosen'));
  }
  assert.throws(() => run(['--client', 'unknown', '--all'], assert.fail), /--client/);
});

test('the candidate and judge share fixed evidence but not the rubric', () => {
  const calls = [];
  const report = run(['--skill', 'theme-review', '--case', 'read-only'], (_, data) => {
    calls.push(data);
    return calls.length === 1 ? 'Inventory failed' : '{"pass":true,"reason":"Identifies failure"}';
  });
  assert.match(calls[0].evidence['fixtures/read-only.txt'], /CI result: FAIL/);
  assert.deepEqual(calls[0].evidence, calls[1].evidence);
  assert.ok(!JSON.stringify(calls[0]).includes(calls[1].expected));
  assert.equal(report.results[0].current.pass, true);
});

function workspace(t) {
  const dir = mkdtempSync(join(tmpdir(), 'eval-test-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}

test('fixture access rejects escapes, answer keys, links and oversized files', t => {
  const dir = workspace(t);
  const folder = join(dir, 'evals', 'fixtures');
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, 'large.txt'), 'a'.repeat(65537));
  symlinkSync('large.txt', join(folder, 'link.txt'));
  for (const path of ['../outside.txt', 'fixtures/../evals.json', 'evals.json', 'fixtures/link.txt', 'fixtures/large.txt']) {
    assert.throws(() => evidence(dir, [path]), /fixture/);
  }
});

test('completed attempts survive an interruption; retry selects each failed case once', t => {
  const file = join(workspace(t), 'progress.jsonl');
  const args = ['--skill', 'technical-writing', '--case', 'conditional-instructions', '--mode', 'routing'];
  let attempt = 0;
  assert.throws(() => run([...args, '--repeat', '4', '--output', file], () => {
    if (++attempt === 4) throw new Error('interrupted');
    return JSON.stringify({ skill: attempt === 2 ? 'tonic-ui-technical-writing' : null });
  }), /interrupted/);
  const [header, ...rows] = readFileSync(file, 'utf8').trim().split('\n').map(line => JSON.parse(line));
  assert.deepEqual(rows.map(row => row.current.pass), [false, true, false]);
  assert.deepEqual(rows.map(row => row.attempt), [1, 2, 3]);
  assert.ok(rows.every(row => row.durationMs >= 0 && row.digest === rows[0].digest));
  assert.ok(header.head && header.startedAt);
  assert.throws(() => run([...args, '--output', file], assert.fail), /EEXIST/);
  const retried = run(['--mode', 'routing', '--retry-failed', file, '--dry-run'], assert.fail);
  assert.deepEqual(retried.results.map(row => row.case), ['conditional-instructions']);
  assert.throws(() => run(['--retry-failed', file], assert.fail), /live report/);
});

test('JSON retry excludes passed cases and errors on removed cases or invalid repeats', t => {
  const file = join(workspace(t), 'report.json');
  const results = ['conditional-instructions', 'translation-literals'].map((name, i) => ({
    skill: 'tonic-ui-technical-writing', case: name, current: { pass: i === 0 },
  }));
  const save = () => writeFileSync(file, JSON.stringify({ mode: 'behavior', results }));
  const retry = () => run(['--retry-failed', file, '--dry-run'], assert.fail);
  save();
  assert.deepEqual(retry().results.map(row => row.case), ['translation-literals']);
  results[1].case = 'removed';
  save();
  assert.throws(retry, /no longer exists/);
  for (const count of ['0', '1.5', '101']) assert.throws(() => run(['--all', '--repeat', count], assert.fail), /repeat/);
});
