import assert from 'node:assert/strict';
import { once } from 'node:events';
import { test } from 'node:test';
import { createHealthServer } from '../src/health.mjs';

async function withServer(run) {
  const server = createHealthServer();
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  try {
    await run(`http://127.0.0.1:${server.address().port}`);
  } finally {
    await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
  }
}

test('health returns only local smoke status', () => withServer(async base => {
  const res = await fetch(`${base}/healthz`);
  assert.equal(res.status, 200);
  assert.equal(res.headers.get('cache-control'), 'no-store');
  assert.deepEqual(await res.json(), { status: 'ok', scope: 'local-smoke' });
}));

test('unknown route is not found', () => withServer(async base => {
  const res = await fetch(`${base}/missing`);
  assert.equal(res.status, 404);
  assert.deepEqual(await res.json(), { error: 'not_found' });
}));

test('unsupported health method is rejected', () => withServer(async base => {
  const res = await fetch(`${base}/healthz`, { method: 'POST' });
  assert.equal(res.status, 405);
  assert.equal(res.headers.get('allow'), 'GET');
  assert.deepEqual(await res.json(), { error: 'method_not_allowed' });
}));
