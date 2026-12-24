import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readAll, announces } from '../src/sources/nip89.mjs'

test('an old announcement is found behind more events than one request returns', async () => {
  const stored = Array.from({ length: 1201 }, (_, i) => ({ id: String(i), created_at: 5000 - i }))
  const ask = async (f) => stored.filter((e) => e.created_at <= (f.until ?? Infinity)).slice(0, f.limit)
  assert.equal((await readAll(ask, { kinds: [31990] })).length, 1201)
})

test('a relay that answers nothing ends the reading', async () => {
  assert.deepEqual(await readAll(async () => [], {}), [])
})

test('an announcement is matched by its name or its alt text, not by a mention', () => {
  const e = (content, tags = []) => ({ content, tags })
  assert.ok(announces(e('{"name":"flotilla"}'), 'Flotilla'))
  assert.ok(announces(e('', [['alt', 'Nostr App: Amber']]), 'Amber'))
  assert.ok(announces(e('null', [['alt', 'NIP-89 handler: Flotilla']]), 'Flotilla'))
  assert.ok(!announces(e('{"name":"Other","about":"like Flotilla"}'), 'Flotilla'))
})
