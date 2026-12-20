import { createServer } from 'node:http'
import { readFileSync } from 'node:fs'

const requireValue = (condition, message) => {
  if (!condition) throw new TypeError(message)
}
const label = value => typeof value === 'string' && value.trim().length > 0 && value.length <= 128
const positive = n => Number.isSafeInteger(n) && n > 0

// One dispatch against a quote, in whole units. Use line IDs because a SKU may repeat.
export function preview(input) {
  const { ref, lines, dispatch } = input ?? {}
  requireValue(label(ref), 'A quote reference is required')
  requireValue(Array.isArray(lines) && lines.length, 'No quote lines')
  requireValue(Array.isArray(dispatch) && dispatch.length, 'No items to ship')
  const byId = new Map()
  for (const item of lines) {
    requireValue(positive(item?.id) && !byId.has(item.id), 'Invalid or duplicate line ID')
    requireValue(label(item.product_ref) && positive(item.qty), 'Invalid SKU or quantity')
    byId.set(item.id, item)
  }

  const packed = new Map()
  const review = []
  const packingList = dispatch.map(entry => {
    const { lineId, units } = entry ?? {}
    requireValue(byId.has(lineId), 'Dispatch references an unknown quote line')
    requireValue(!packed.has(lineId), 'Duplicate dispatch line')
    const item = byId.get(lineId)
    requireValue(positive(units) && units <= item.qty, 'Invalid dispatch quantity')
    packed.set(lineId, units)
    const code = item.product_custom_code
    // Only preserve supplied text. Never infer codes or erase a leading zero.
    const hsCode = label(code) ? code.trim() : null
    if (!hsCode) review.push({ lineId, reason: 'Check customs code' })
    return { lineId, sku: item.product_ref, units, hsCode }
  })
  const remaining = lines.map(({ id, qty }) => ({
    lineId: id, units: qty - (packed.get(id) ?? 0)
  })).filter(line => line.units > 0)
  return { quote: ref, packingList, remaining, review }
}

export function server() {
  return createServer(async (req, res) => {
    const reply = (code, data) => {
      res.writeHead(code, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' })
      res.end(JSON.stringify(data, null, 2) + '\n')
    }
    if (req.url !== '/preview') return reply(404, { error: 'Unknown path' })
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST')
      return reply(405, { error: 'Use POST' })
    }
    if (req.headers['content-type']?.split(';')[0].trim() !== 'application/json') {
      return reply(415, { error: 'Expected application/json' })
    }
    try {
      let size = 0
      const chunks = []
      for await (const chunk of req) {
        size += chunk.length
        if (size > 65536) return reply(413, { error: 'Body exceeds 64 KiB' })
        chunks.push(chunk)
      }
      const input = JSON.parse(Buffer.concat(chunks).toString('utf8'))
      return reply(200, preview(input))
    } catch (error) {
      return reply(400, { error: error instanceof TypeError ? error.message : 'Invalid JSON' })
    }
  })
}

if (import.meta.main) {
  if (process.argv.includes('--serve')) server().listen(8080, '127.0.0.1')
  else console.log(JSON.stringify(preview(JSON.parse(readFileSync(new URL('example.json', import.meta.url)))), null, 2))
}
