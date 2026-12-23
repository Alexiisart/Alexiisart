// Two snapshots, one currency (DOP). Amounts are integer centavos.
function index(rows) {
  const byRef = new Map()
  for (const { ref, cents } of rows) {
    if (typeof ref !== 'string' || !ref.trim() || ref.trim() !== ref ||
        !Number.isSafeInteger(cents) || cents <= 0) {
      throw new TypeError('Expected a reference and a positive amount in centavos')
    }
    const amounts = byRef.get(ref) ?? []
    amounts.push(cents)
    byRef.set(ref, amounts)
  }
  return byRef
}

export function reconcile(orders, receipts) {
  const due = index(orders)
  const paid = index(receipts)
  const refs = new Set([...due.keys(), ...paid.keys()])
  return Array.from(refs).sort().map(ref => {
    const expected = due.get(ref) ?? []
    const received = paid.get(ref) ?? []
    let status
    if (expected.length > 1 || received.length > 1) status = 'ambiguous'
    else if (!expected.length) status = 'unknown_order'
    else if (!received.length) status = 'missing_receipt'
    else status = expected[0] === received[0] ? 'matched' : 'amount_mismatch'
    return { ref, expected, received, status }
  })
}
