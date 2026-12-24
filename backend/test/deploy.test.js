// The settings that change between your computer and the deployed site. Run with: npm test
// No database is needed: none of these requests get as far as the database.

const test = require('node:test');
const assert = require('node:assert/strict');

process.env.GOOGLE_CLIENT_ID = 'test-id';
process.env.GOOGLE_CLIENT_SECRET = 'test-secret';
process.env.FRONTEND_URL = 'https://site.example/';
process.env.TRUST_PROXY = '1';

const { createApp } = require('../src/app');

let server;
let base;
test.before(async () => {
  server = createApp().listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});
test.after(() => server.close());

const allowed = async (origin) =>
  (await fetch(`${base}/health`, { headers: { Origin: origin } })).headers.get('access-control-allow-origin');

test('the deployed website may call the backend, a local page may not', async () => {
  assert.equal(await allowed('https://site.example'), 'https://site.example');
  assert.equal(await allowed('http://localhost:5173'), null);
});

test('Google sign-in starts with the callback address', async () => {
  const res = await fetch(`${base}/api/v1/auth/oauth/google`, { redirect: 'manual' });
  const target = new URL(res.headers.get('location'));
  assert.equal(target.searchParams.get('redirect_uri'), 'http://localhost:4000/api/v1/auth/oauth/google/callback');
});

// An incomplete body fails before any database lookup, and counts as a failed attempt.
const signIn = (email, address) =>
  fetch(`${base}/api/auth/signin`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Forwarded-For': address },
    body: JSON.stringify({ email }),
  }).then((res) => res.status);

test('ten failed sign-ins block that email, but not classmates on the same network', async () => {
  for (let i = 0; i < 10; i += 1) assert.equal(await signIn('a@example.com', '203.0.113.5'), 400);
  assert.equal(await signIn('a@example.com', '203.0.113.5'), 429);
  assert.equal(await signIn('b@example.com', '203.0.113.5'), 400);
});

test('each visitor behind the proxy is counted separately', async () => {
  assert.equal(await signIn('a@example.com', '198.51.100.7'), 400);
});
