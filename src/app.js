const { createServer } = require('node:http');

const greet = (greeting = process.env.GREETING ?? 'Hello') => `${greeting}, world`;

const app = createServer((req, res) => {
  if (req.url === '/health') return res.end('ok\n');
  if (req.url === '/') return res.end(`${greet()}\n`);
  res.writeHead(404).end();
});

module.exports = { app, greet };
