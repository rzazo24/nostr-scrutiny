// NIP-89: the app's own announcement on Nostr (kind 31990), if it publishes one: which key speaks for the app, and what it says it handles.
// Anyone can announce any app, so what is found here still needs its key checked: `pubkey` may be a third party's.
import WebSocket from 'ws'
import { verifyEvent } from 'nostr-tools'

// relay.ditto.pub keeps many more announcements than the others (2026-12-24: Flotilla's was found only there)
export const RELAYS = ['wss://relay.primal.net', 'wss://nos.lol', 'wss://nostr.mom', 'wss://relay.ditto.pub', 'wss://offchain.pub', 'wss://relay.snort.social']
// It allows about 1 MB a minute per IP, so it is only asked for one author's announcements (`nip89Pubkey`), never for everybody's
const SMALL_ONLY = ['wss://relay.damus.io']
const PAGE = 500
const MAX_PAGES = 40

/** Every event one relay has for the filter, going back page by page: a relay returns only its newest ones to a single request. */
export async function readAll(ask, filter) {
  const seen = new Map()
  let until
  for (let i = 0; i < MAX_PAGES; i++) {
    const page = await ask({ ...filter, limit: PAGE, ...(until === undefined ? {} : { until }) })
    const before = seen.size
    for (const e of page) seen.set(e.id, e)
    if (seen.size === before) break
    until = page.reduce((min, e) => Math.min(min, e.created_at), Infinity)
  }
  return [...seen.values()]
}

const meta = (e) => { try { return JSON.parse(e.content) ?? {} } catch { return {} } }
const plain = (s) => String(s ?? '').trim().toLowerCase()

/** Whether an announcement is for the app called `name`: by its name, or by its "alt" text ("Nostr App: X", "NIP-89 handler: X"). */
export function announces(e, name) {
  const alt = e.tags.find((t) => t[0] === 'alt')?.[1]?.replace(/^(NIP-89 handler|Nostr App):/i, '')
  return [meta(e).name, meta(e).display_name, alt].some((n) => plain(n) === plain(name))
}

/** One connection to a relay, asked one filter at a time. Signatures are left to the caller: checking thousands of them takes minutes. */
export async function open(url) {
  const ws = new WebSocket(url, { handshakeTimeout: 8000 })
  await new Promise((ok, fail) => { ws.once('open', ok); ws.once('error', fail) })
  ws.on('error', () => {})
  let n = 0
  const ask = (filter) => new Promise((ok, fail) => {
    const id = `q${n++}`
    const events = []
    const done = (error) => {
      clearTimeout(timer); ws.off('message', read); ws.off('close', closed)
      if (error) fail(new Error(`${url}: ${error}`)); else ok(events)
    }
    const read = (data) => {
      let m
      try { m = JSON.parse(data) } catch { return }
      if (m[1] !== id) return
      if (m[0] === 'EVENT') events.push(m[2])
      else if (m[0] === 'EOSE') { ws.send(JSON.stringify(['CLOSE', id])); done() }
      else if (m[0] === 'CLOSED') done(m[2] || 'closed')
    }
    const closed = () => done('connection closed')
    const timer = setTimeout(() => done('no answer'), 15000)
    ws.on('message', read); ws.on('close', closed)
    ws.send(JSON.stringify(['REQ', id, filter]))
  })
  return { ask, close: () => ws.terminate() }
}

/** The announcements found. A relay that could not be read in full is handed to `onError`, so "not found" can say where it was looked for. */
export async function nip89(name, pubkey, onError = () => {}) {
  const filter = { kinds: [31990], ...(pubkey ? { authors: [pubkey] } : {}) }
  const found = new Map()
  await Promise.all([...RELAYS, ...(pubkey ? SMALL_ONLY : [])].map(async (relay) => {
    let link
    try {
      link = await open(relay)
      for (const e of await readAll(link.ask, filter)) {
        if (!pubkey && !announces(e, name)) continue
        if (!verifyEvent(e)) continue
        found.set(e.id, { e, relays: [...(found.get(e.id)?.relays ?? []), relay] })
      }
    } catch (error) { onError(relay, String(error?.message ?? error)) } finally { link?.close() }
  }))
  return [...found.values()].sort((a, b) => b.e.created_at - a.e.created_at).map(({ e, relays }) => ({ id: e.id, pubkey: e.pubkey, created: new Date(e.created_at * 1000).toISOString(), name: meta(e).name ?? null, website: meta(e).website ?? null, handles: e.tags.filter((t) => t[0] === 'k').map((t) => t[1]), platforms: [...new Set(e.tags.filter((t) => ['web', 'ios', 'android'].includes(t[0])).map((t) => t[0]))], relays: relays.sort() }))
}
