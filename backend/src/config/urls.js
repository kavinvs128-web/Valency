// Addresses that differ between your computer and the deployed site. Set them as environment
// variables when deploying; without them everything points at the local servers.
const LOCAL_ORIGINS = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:5500',
  'http://127.0.0.1:5500',
  'http://localhost:8080',
  'http://127.0.0.1:8080',
];

const clean = (url) => url.trim().replace(/\/+$/, '');

function frontendUrl() {
  return clean(process.env.FRONTEND_URL || 'http://localhost:5173');
}

// Once FRONTEND_URL is set, the local addresses are no longer allowed.
function allowedOrigins() {
  const extra = (process.env.CORS_ORIGIN || '').split(',').map(clean).filter(Boolean);
  return process.env.FRONTEND_URL ? [frontendUrl(), ...extra] : [...LOCAL_ORIGINS, ...extra];
}

function googleCallbackUrl() {
  return process.env.GOOGLE_CALLBACK_URL || 'http://localhost:4000/api/v1/auth/oauth/google/callback';
}

module.exports = { frontendUrl, allowedOrigins, googleCallbackUrl };
