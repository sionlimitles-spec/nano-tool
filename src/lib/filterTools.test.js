import test from 'node:test'
import assert from 'node:assert/strict'
import { tools } from '../data/tools.js'
import { filterTools } from './filterTools.js'

test('Universal Downloader ada di posisi pertama dan katalog punya minimal enam tools', () => {
  assert.equal(tools[0].id, 'universal-downloader')
  assert.ok(tools.length >= 6)
})

test('pencarian tidak peka huruf besar/kecil dan mencocokkan deskripsi', () => {
  assert.equal(filterTools(tools, 'REMOVE BG', 'all').length, 1)
  assert.equal(filterTools(tools, 'latar foto', 'all')[0].id, 'remove-bg')
})

test('kategori membatasi hasil dan query bisa digabung dengan kategori', () => {
  assert.ok(filterTools(tools, '', 'ai').every((tool) => tool.category === 'ai'))
  assert.equal(filterTools(tools, 'video', 'utilities').length, 0)
})

test('pencarian kosong menghasilkan array kosong', () => {
  assert.deepEqual(filterTools(tools, 'alat yang tidak ada', 'all'), [])
})
