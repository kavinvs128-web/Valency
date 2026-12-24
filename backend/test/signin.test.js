// Unit tests for password sign-in. Run with: npm test
// The User model is replaced by a small fake, so no database is needed.

const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const bcrypt = require('bcryptjs');

process.env.JWT_SECRET = 'test-secret';

const userModelPath = require.resolve(path.join(__dirname, '../src/models/user.model.js'));
let userInDb = null;
require.cache[userModelPath] = {
  id: userModelPath,
  filename: userModelPath,
  loaded: true,
  exports: { findOne: async () => userInDb },
};

const { signIn } = require('../src/controllers/auth.controller');

async function run(body) {
  const out = { status: 200, body: null, error: null };
  const res = {
    status(code) { out.status = code; return res; },
    json(data) { out.body = data; return res; },
  };
  await signIn({ body }, res, (err) => { out.error = err; });
  return out;
}

const LOGIN = { email: 'student@example.com', password: 'test-password' };

test('a Google-only account gets a clear message, not a server error', async () => {
  userInDb = { _id: 'user-1', email: LOGIN.email, googleId: 'g-1' };
  const out = await run(LOGIN);
  assert.equal(out.error, null);
  assert.equal(out.status, 401);
  assert.match(out.body.message, /Google/);
});

test('the right password signs in', async () => {
  userInDb = { _id: 'user-1', email: LOGIN.email, passwordHash: await bcrypt.hash(LOGIN.password, 4) };
  const out = await run(LOGIN);
  assert.equal(out.status, 200);
  assert.ok(out.body.token);
});

test('a wrong password is refused', async () => {
  userInDb = { _id: 'user-1', email: LOGIN.email, passwordHash: await bcrypt.hash('another-password', 4) };
  const out = await run(LOGIN);
  assert.equal(out.status, 401);
  assert.equal(out.body.message, 'Invalid email or password.');
});
