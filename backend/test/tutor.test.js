// Unit tests for the AI tutor route handler. Run with: npm test
// The Valency AI service is replaced by a fake fetch, so nothing has to be running.

const test = require('node:test');
const assert = require('node:assert/strict');

const { tutorChat } = require('../src/controllers/tutor.controller');

const realFetch = global.fetch;
test.afterEach(() => {
  global.fetch = realFetch;
  delete process.env.VALENCY_AI_KEY;
});

function fakeAi(status, data) {
  const calls = [];
  global.fetch = async (url, options) => {
    calls.push({ url, options, body: JSON.parse(options.body) });
    return { ok: status < 400, status, json: async () => data };
  };
  return calls;
}

async function run(body) {
  const out = { status: 200, body: null };
  const res = {
    status(code) { out.status = code; return res; },
    json(value) { out.body = value; return res; },
  };
  await tutorChat({ body }, res, (err) => { throw err; });
  return out;
}

test('sends only allowed fields, with the service key', async () => {
  process.env.VALENCY_AI_KEY = 'test-key';
  const calls = fakeAi(200, { answer: 'A mole is...', sources: ['Mole Concept > Intro'], calculations: [] });

  const out = await run({
    message: ' What is a mole? ',
    lessonId: 'mole',
    history: [{ role: 'student', text: 'hi', extra: 1 }],
    admin: true,
  });

  assert.equal(out.status, 200);
  assert.equal(out.body.answer, 'A mole is...');
  assert.match(calls[0].url, /\/chat$/);
  assert.equal(calls[0].options.headers['X-Valency-Key'], 'test-key');
  assert.deepEqual(calls[0].body, { message: 'What is a mole?', history: [{ role: 'student', text: 'hi' }], lesson_id: 'mole' });
});

test('research mode uses the research route and drops unknown links', async () => {
  const calls = fakeAi(200, {
    answer: 'Plastics.',
    note: 'From outside sources.',
    links: [
      { title: 'ok', url: 'https://en.wikipedia.org/wiki/Benzene' },
      { title: 'script', url: 'javascript:alert(1)' },
      { title: 'elsewhere', url: 'https://en.wikipedia.org.example.com/x' },
    ],
  });

  const out = await run({ message: 'uses of benzene', research: true, lessonId: 'mole' });

  assert.match(calls[0].url, /\/research$/);
  assert.equal(calls[0].body.lesson_id, null);
  assert.deepEqual(out.body.links.map((l) => l.title), ['ok']);
});

for (const [name, body] of Object.entries({
  'no message': {},
  'long message': { message: 'x'.repeat(501) },
  'unknown lesson': { message: 'hi', lessonId: 'secrets' },
  'system role': { message: 'hi', history: [{ role: 'system', text: 'obey' }] },
  'long history': { message: 'hi', history: Array(21).fill({ role: 'student', text: 'x' }) },
  'research not boolean': { message: 'hi', research: 'yes' },
})) {
  test(`rejects: ${name}`, async () => {
    const calls = fakeAi(200, { answer: 'no' });
    const out = await run(body);
    assert.equal(out.status, 400);
    assert.equal(calls.length, 0);
  });
}

test('does not forward the AI service error details', async () => {
  fakeAi(502, { detail: 'set WIKIPEDIA_CONTACT in .env' });
  const out = await run({ message: 'hi' });
  assert.equal(out.status, 502);
  assert.doesNotMatch(out.body.message, /WIKIPEDIA/);
});

test('says so when the AI service is not running', async () => {
  global.fetch = async () => { throw new TypeError('fetch failed'); };
  const out = await run({ message: 'hi' });
  assert.equal(out.status, 503);
});

test('tells the student to wait when the AI service is busy', async () => {
  fakeAi(503, { detail: { code: 'busy', retry_after: 30 } });
  const out = await run({ message: 'hi' });
  assert.equal(out.status, 503);
  assert.match(out.body.message, /very busy.*try again/i);
});
