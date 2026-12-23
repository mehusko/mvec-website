import test from 'node:test';
import assert from 'node:assert/strict';
const { isNotFound, loadJobs } = await import('../lib/jobs.js');

test('a missing jobs blob counts as not found', () => {
  class BlobNotFoundError extends Error { constructor() { super('Vercel Blob: The requested blob does not exist'); } }
  assert.equal(isNotFound(new BlobNotFoundError()), true);
  assert.equal(isNotFound(new Error('Vercel Blob: The requested blob does not exist')), true);
  assert.equal(isNotFound(new Error('Vercel Blob: Access denied')), false);
  assert.equal(isNotFound(null), false);
});

test('without a store the repo jobs are used', async () => {
  delete process.env.BLOB_READ_WRITE_TOKEN;
  const d = await loadJobs();
  assert.ok(Array.isArray(d.jobs));
});
