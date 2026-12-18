import { createServer } from 'node:http';
import { pathToFileURL } from 'node:url';

// Local W1 smoke only; not authentication, readiness, or game simulation.
export function createHealthServer() {
  return createServer((req, res) => {
    res.setHeader('content-type', 'application/json; charset=utf-8');
    res.setHeader('cache-control', 'no-store');
    if (req.url !== '/healthz') {
      res.writeHead(404).end(JSON.stringify({ error: 'not_found' }));
      return;
    }
    if (req.method !== 'GET') {
      res.setHeader('allow', 'GET');
      res.writeHead(405).end(JSON.stringify({ error: 'method_not_allowed' }));
      return;
    }
    res.writeHead(200).end(JSON.stringify({ status: 'ok', scope: 'local-smoke' }));
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const server = createHealthServer();
  server.listen(3001, '127.0.0.1', () => {
    console.log('Local health: http://127.0.0.1:3001/healthz');
  });
  for (const signal of ['SIGINT', 'SIGTERM']) {
    process.once(signal, () => server.close());
  }
}
