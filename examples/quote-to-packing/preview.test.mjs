import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { preview, server } from './preview.mjs'

const fixture = () => JSON.parse(readFileSync(new URL('example.json', import.meta.url)))

test('only packed units go on the list and missing codes are flagged', () => {
  const data = fixture()
  data.lines[0].unitPrice = 14
  data.lines[0].privateNote = 'Internal'
  const result = preview(data)
  assert.deepEqual(result.packingList, [
    { lineId: 1, sku: 'BOX-S', units: 8, hsCode: '012345' },
    { lineId: 2, sku: 'BOX-L', units: 2, hsCode: null }
  ])
  assert.deepEqual(result.remaining, [{ lineId: 1, units: 4 }, { lineId: 2, units: 4 }])
  assert.deepEqual(result.review, [{ lineId: 2, reason: 'Check customs code' }])
  assert.deepEqual(preview(data), result)
})
test('an unshipped line stays open even if its SKU repeats', () => {
  const data = fixture()
  data.lines[1].product_ref = data.lines[0].product_ref
  data.dispatch = [{ lineId: 1, units: 12 }]
  assert.deepEqual(preview(data).remaining, [{ lineId: 2, units: 6 }])
  assert.deepEqual(preview(data).review, [])
})
test('rejects unknown lines, excess units and ambiguous dispatches', () => {
  for (const entry of [{ lineId: 3, units: 1 }, { lineId: 1, units: 13 }, { lineId: 2, units: 0 }, { lineId: 1, units: 1.5 }]) {
    assert.throws(() => preview({ ...fixture(), dispatch: [entry] }), TypeError)
  }
  const data = fixture()
  data.dispatch.push(data.dispatch[0])
  assert.throws(() => preview(data), /Duplicate dispatch/)
  data.lines.push(data.lines[0])
  assert.throws(() => preview(data), /duplicate line ID/)
})
test('API accepts the example and rejects malformed or oversized requests', async t => {
  const api = server().listen(0, '127.0.0.1')
  t.after(() => api.close())
  await new Promise(resolve => api.once('listening', resolve))
  const url = 'http://127.0.0.1:' + api.address().port + '/preview'
  const post = body => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body })
  const ok = await post(JSON.stringify(fixture()))
  assert.equal(ok.status, 200)
  assert.deepEqual(await ok.json(), preview(fixture()))
  assert.equal((await post('{')).status, 400)
  assert.equal((await post('a'.repeat(65537))).status, 413)
  assert.equal((await fetch(url)).status, 405)
  assert.equal((await fetch(url, { method: 'POST', body: 'text' })).status, 415)
})
