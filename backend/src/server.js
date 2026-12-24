require('dotenv').config();
const dns = require('dns');
const mongoose = require('mongoose');
const { createApp } = require('./app');

// The mongodb+srv:// lookup needs a resolver that can do SRV records.
// On some Windows setups the system resolver can't do that, so we fall
// back to public DNS (8.8.8.8/1.1.1.1) — but those aren't reachable on
// every network either (VPNs, hotel/campus wifi, some ISPs), so try the
// system resolver first and only switch if it fails.
//
// A single public-DNS attempt can also time out (flaky wifi, a local DNS
// stub such as 127.0.0.1 refusing queries), which used to crash the server
// with an unhandled querySrv ETIMEOUT. So we keep retrying, rotating through
// the system resolver and several public resolvers, instead of giving up.
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const RESOLVER_SETS = [
  null, // system resolver
  ['8.8.8.8', '1.1.1.1'],
  ['1.1.1.1', '8.8.4.4'],
  ['9.9.9.9', '8.8.8.8'],
];
const MAX_ATTEMPTS = Number(process.env.MONGODB_CONNECT_ATTEMPTS) || 12;
const SYSTEM_DNS = dns.getServers();

async function connectWithDnsFallback() {
  let lastErr;
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    const servers = RESOLVER_SETS[(attempt - 1) % RESOLVER_SETS.length];
    dns.setServers(servers || SYSTEM_DNS);
    try {
      await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 15000 });
      return;
    } catch (err) {
      lastErr = err;
      console.warn(
        `MongoDB connect failed (attempt ${attempt}/${MAX_ATTEMPTS}, DNS: ${servers ? servers.join(', ') : 'system'}):`,
        err.code || err.message
      );
      await sleep(Math.min(2000 * attempt, 10000));
    }
  }
  throw lastErr;
}

async function main(){

const app=createApp();

const port=process.env.PORT || 5000;


await connectWithDnsFallback();


console.log("MongoDB connected");

app.listen(port,()=>{

console.log(
`Backend listening on port ${port}`
);

});


}


main().catch((err) => {
  console.error('Could not connect to MongoDB after several attempts:', err.code || err.message);
  console.error('Check your internet/VPN, that your IP is allowed in MongoDB Atlas > Network Access, and that DNS works (try: nslookup -type=SRV _mongodb._tcp.cluster3.de5esfj.mongodb.net 8.8.8.8).');
  process.exit(1);
});