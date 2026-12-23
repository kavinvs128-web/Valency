// Tests for working out a student's missed questions from saved attempts, and the routes that use them.
// No database or AI service is needed.

const test = require('node:test');
const assert = require('node:assert/strict');

const focus = require('../src/ai/attemptFocus');
const { getFocus } = require('../src/controllers/focus.controller');
const { makeQuiz } = require('../src/controllers/quiz.controller');

const item = (question, correct, correctAnswer = 'right') => ({ question, chosen: 'x', correctAnswer, correct });
const attempt = (assessment, scorePct, breakdown) => ({ assessment, scorePct, breakdown });

test('finds the lesson from the attempt name', () => {
  assert.equal(focus.lessonOf('AI Quiz — Mole Concept'), 'mole');
  assert.equal(focus.lessonOf('AI Quiz — Oxidation And Reduction'), 'redox');
  assert.equal(focus.lessonOf('Weekly Test — Oxidation and Reduction (Practice)'), 'redox');
  assert.equal(focus.lessonOf('AI Quiz — Gaseous State'), 'gaseous');
  assert.equal(focus.lessonOf('AI Quiz — Fundamentals of Organic Chemistry'), 'organic');
  assert.equal(focus.lessonOf('AI Quiz — Haloalkanes and Haloarenes'), 'haloalkanes');
  assert.equal(focus.lessonOf('Weekly Test — Nuclear Chemistry'), null);
  assert.equal(focus.lessonOf(undefined), null);
});

test('a question answered wrong and then right is not missed', () => {
  const attempts = [ // newest first
    attempt('AI Quiz — Mole Concept', 100, [item('What is a mole?', true)]),
    attempt('AI Quiz — Mole Concept', 50, [item('What is a mole?', false), item('Avogadro number?', false, '6.022e23')]),
  ];
  assert.deepEqual(focus.missedQuestions(attempts, 'mole'), [{ question: 'Avogadro number?', answer: '6.022e23' }]);
});

test('a question answered right and then wrong is missed', () => {
  const attempts = [
    attempt('AI Quiz — Mole Concept', 0, [item('What is a mole?', false)]),
    attempt('AI Quiz — Mole Concept', 100, [item('What is a mole?', true)]),
  ];
  assert.equal(focus.missedQuestions(attempts, 'mole').length, 1);
});

test('only the asked lesson counts, and the list is capped and trimmed', () => {
  const many = Array.from({ length: 12 }, (_, n) => item(`Question ${n}`, false, 'a'.repeat(500)));
  const attempts = [
    attempt('AI Quiz — Periodic Classification of Elements', 0, [item('Other lesson', false)]),
    attempt('AI Quiz — Mole Concept', 0, [...many, { question: 5 }, null]),
  ];
  const missed = focus.missedQuestions(attempts, 'mole');
  assert.equal(missed.length, 8);
  assert.equal(missed[0].answer.length, 200);
  assert.ok(missed.every((m) => m.question !== 'Other lesson'));
});

test('summary uses the last five attempts in the lesson', () => {
  const attempts = [10, 20, 30, 40, 50, 100].map((pct) => attempt('AI Quiz — Mole Concept', pct, []));
  attempts.push(attempt('AI Quiz — Periodic Classification of Elements', 0, []));
  const summary = focus.summarise(attempts, 'mole');
  assert.equal(summary.attempts, 6);
  assert.equal(summary.averagePct, 30);
  assert.deepEqual(focus.summarise([], 'mole'), { attempts: 0, averagePct: null, missedCount: 0, missed: [] });
});

// ---- the routes ----

const realFetch = global.fetch;
const realRecent = focus.recentAttempts;
test.afterEach(() => { global.fetch = realFetch; focus.recentAttempts = realRecent; });

const QUESTION = { question: 'Q?', options: ['a', 'b', 'c', 'd'], answer: 0, explanation: 'Because.' };

function setUp(attempts) {
  const calls = [];
  focus.recentAttempts = async (userId) => { calls.push(userId); return attempts; };
  global.fetch = async (url, options) => {
    calls.push(JSON.parse(options.body));
    return { ok: true, status: 200, json: async () => ({ lesson: 'Mole Concept', questions: [QUESTION] }) };
  };
  return calls;
}

async function run(handler, req) {
  const out = { status: 200, body: null };
  const res = {
    status(code) { out.status = code; return res; },
    json(value) { out.body = value; return res; },
  };
  await handler({ user: { _id: 'u1' }, ...req }, res, (err) => { throw err; });
  return out;
}

test('quiz with focus sends the missed questions found in the database, not the request', async () => {
  const calls = setUp([attempt('AI Quiz — Mole Concept', 0, [item('Avogadro number?', false, '6.022e23')])]);
  const out = await run(makeQuiz, { body: { lessonId: 'mole', focus: true, missed: [{ question: 'forged' }] } });
  assert.equal(out.status, 200);
  assert.deepEqual(calls.at(-1).missed, [{ question: 'Avogadro number?', answer: '6.022e23' }]);
});

test('quiz without focus sends no missed questions and does not read attempts', async () => {
  const calls = setUp([]);
  await run(makeQuiz, { body: { lessonId: 'mole' } });
  assert.deepEqual(calls.at(-1).missed, []);
  assert.equal(calls.filter((c) => c === 'u1').length, 0);
});

test('focus quiz with nothing missed says so and asks no one', async () => {
  const calls = setUp([attempt('AI Quiz — Mole Concept', 100, [item('Q', true)])]);
  const out = await run(makeQuiz, { body: { lessonId: 'mole', focus: true } });
  assert.equal(out.status, 400);
  assert.ok(!calls.some((c) => c && c.lesson_id));
});

test('focus must be true or false', async () => {
  setUp([]);
  assert.equal((await run(makeQuiz, { body: { lessonId: 'mole', focus: 'yes' } })).status, 400);
});

test('focus route returns only the signed-in student\'s summary', async () => {
  const calls = setUp([attempt('AI Quiz — Mole Concept', 60, [item('Q1', false)])]);
  const out = await run(getFocus, { query: { lessonId: 'mole' } });
  assert.deepEqual(out.body, { lessonId: 'mole', attempts: 1, averagePct: 60, missedCount: 1, missed: ['Q1'] });
  assert.deepEqual(calls, ['u1']);
});

test('focus route rejects an unknown lesson', async () => {
  setUp([]);
  assert.equal((await run(getFocus, { query: { lessonId: 'secrets' } })).status, 400);
  assert.equal((await run(getFocus, { query: {} })).status, 400);
});
