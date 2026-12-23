import test from 'node:test'
import assert from 'node:assert/strict'
import { reconcile } from './reconcile.mjs'

const a = { ref: 'A', cents: 100 }
const b = { ref: 'B', cents: 200 }
test('matches by reference, independent of row order', () => {
  assert.deepEqual(reconcile([a, b], [b, a]).map(r => r.status), ['matched', 'matched'])
})
test('detects a one-centavo difference', () => {
  assert.equal(reconcile([a], [{ ...a, cents: 99 }])[0].status, 'amount_mismatch')
})
test('preserves both sides of an unmatched pair', () => {
  assert.deepEqual(reconcile([a], [b]).map(r => r.status), ['missing_receipt', 'unknown_order'])
})
test('does not silently sum or discard repeated receipts', () => {
  assert.deepEqual(reconcile([a], [a, a])[0], {
    ref: 'A', expected: [100], received: [100, 100], status: 'ambiguous'
  })
})
test('duplicate orders take precedence over a possible match', () => {
  assert.equal(reconcile([a, a], [a])[0].status, 'ambiguous')
})
test('rejects malformed references and unsafe money values', () => {
  for (const item of [{ ref: ' ' }, { ref: ' A' }, { cents: 1.1 }, { cents: 0 },
                      { cents: -1 }, { cents: 2 ** 53 }, { cents: '100' }]) {
    assert.throws(() => reconcile([a], [{ ...a, ...item }]), TypeError)
  }
})
