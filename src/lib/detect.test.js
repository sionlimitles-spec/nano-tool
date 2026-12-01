import test from 'node:test'
import assert from 'node:assert/strict'
import { cleanUrl, detectPlatform, normalizeUrl } from './detect.js'

test('URL tempelan dibersihkan dari spasi, baris baru, dan karakter zero-width', () => {
  assert.equal(normalizeUrl('  tiktok.com/@user/video/123\n\u200B'), 'https://tiktok.com/@user/video/123')
})

test('deteksi mengenali link tanpa skema dan link pendek TikTok', () => {
  assert.equal(detectPlatform('vm.tiktok.com/ZMabc123')?.id, 'tiktok')
})

test('input panjang tidak dipotong', () => {
  const longUrl = `https://www.tiktok.com/@user/video/123?caption=${'a'.repeat(5000)}`
  assert.equal(cleanUrl(longUrl).length, longUrl.length)
  assert.equal(detectPlatform(longUrl)?.id, 'tiktok')
})
