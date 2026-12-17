/**
 * Production entry point for Hostinger Node.js hosting (and any other Node host).
 * Hostinger sets PORT; this file starts Next.js on it.
 *   Build:  npm install && npm run build
 *   Start:  npm start   (runs: node server.js)
 */
const { createServer } = require("node:http");
const next = require("next");

const port = parseInt(process.env.PORT || "3000", 10);
const hostname = process.env.HOSTNAME_BIND || "0.0.0.0";
const app = next({ dev: false, hostname, port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  createServer((req, res) => handle(req, res)).listen(port, hostname, () => {
    console.log(`> ModelGate ready on http://${hostname}:${port}`);
  });
}).catch((err) => { console.error(err); process.exit(1); });
