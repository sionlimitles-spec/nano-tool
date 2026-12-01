import test from 'node:test'
import assert from 'node:assert/strict'
import { resolveWithRetry } from './resolve.js'

test('error validasi HTTP 400 tidak diulang', async () => {
  const originalFetch = globalThis.fetch
  let requests = 0
  let retries = 0
  globalThis.fetch = async () => {
    requests += 1
    return new Response(JSON.stringify({ ok: false, error: 'Hanya TikTok' }), { status: 400 })
  }
  try {
    await assert.rejects(resolveWithRetry('https://example.com', () => { retries += 1 }), /Hanya TikTok/)
    assert.equal(requests, 1)
    assert.equal(retries, 0)
  } finally {
    globalThis.fetch = originalFetch
  }
})
