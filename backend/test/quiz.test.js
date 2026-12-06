// Unit tests for the AI quiz route handler. The Valency AI service is replaced by a fake fetch.

const test = require('node:test');
const assert = require('node:assert/strict');

const { makeQuiz } = require('../src/controllers/quiz.controller');

const realFetch = global.fetch;
test.afterEach(() => { global.fetch = realFetch; });

const GOOD = { question: 'Q?', options: ['a', 'b', 'c', 'd'], answer: 2, explanation: 'Because.', source: 'Mole > A' };

function fakeAi(data) {
  const calls = [];
  global.fetch = async (url, options) => {
    calls.push({ url, body: JSON.parse(options.body) });
    return { ok: true, status: 200, json: async () => data };
  };
  return calls;
}

async function run(body) {
  const out = { status: 200, body: null };
  const res = {
    status(code) { out.status = code; return res; },
    json(value) { out.body = value; return res; },
  };
  await makeQuiz({ body }, res, (err) => { throw err; });
  return out;
}

test('asks for five questions and returns only known fields', async () => {
  const calls = fakeAi({ lesson: 'Mole Concept', questions: [{ ...GOOD, extra: 'x' }] });
  const out = await run({ lessonId: 'mole', avoid: ['Old?'], count: 100 });
  assert.match(calls[0].url, /\/quiz$/);
  assert.deepEqual(calls[0].body, { lesson_id: 'mole', count: 5, avoid: ['Old?'], missed: [] });
  assert.deepEqual(out.body.questions, [GOOD]);
});

for (const [name, body] of Object.entries({
  'no lesson': {},
  'unknown lesson': { lessonId: 'secrets' },
  'too many earlier questions': { lessonId: 'mole', avoid: Array(31).fill('q') },
  'earlier question not text': { lessonId: 'mole', avoid: [5] },
})) {
  test(`rejects: ${name}`, async () => {
    const calls = fakeAi({});
    assert.equal((await run(body)).status, 400);
    assert.equal(calls.length, 0);
  });
}

for (const [name, change] of Object.entries({
  'three options': { options: ['a', 'b', 'c'] },
  'answer out of range': { answer: 4 },
  'no explanation': { explanation: '' },
})) {
  test(`never passes on a broken quiz: ${name}`, async () => {
    fakeAi({ questions: [{ ...GOOD, ...change }] });
    assert.equal((await run({ lessonId: 'mole' })).status, 502);
  });
}
