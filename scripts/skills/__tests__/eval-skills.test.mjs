import assert from 'node:assert/strict';
import { test } from 'node:test';
import { instructions, run } from '../eval-skills.mjs';
import { clientRequest, evaluate } from '../lib/evaluate.mjs';

const item = { skill: 'writing', prompt: 'Rewrite the warning.', expected_output: 'Keep the condition first.' };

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
  assert.deepEqual(preview.results, [{ skill: 'tonic-ui-technical-writing', case: 'conditional-instructions' }]);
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
