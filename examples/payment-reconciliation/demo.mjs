import { reconcile } from './reconcile.mjs'

const orders = [
  { ref: 'A01', cents: 125000 },
  { ref: 'A02', cents: 85000 },
  { ref: 'A03', cents: 31000 },
  { ref: 'A04', cents: 55000 }
]
const receipts = [
  { ref: 'A02', cents: 84999 },
  { ref: 'A01', cents: 125000 },
  { ref: 'A04', cents: 55000 },
  { ref: 'A04', cents: 55000 },
  { ref: 'A05', cents: 90000 }
]
console.table(reconcile(orders, receipts))
