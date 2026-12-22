// Looks again at every client that has a sheet and writes down what changed since the last look, so its sheet can be checked by hand.
// It never edits a sheet or publishes anything. Meant to run once a week (deploy/scrutiny-watch.timer).
//   node src/watch.mjs [--dry-run] [client…]     (--dry-run prints the report and remembers nothing)
// The first look at a client compares with its newest copy in data/. After that, with what the previous run saw, kept in
// ~/.local/state/scrutiny-watch (SCRUTINY_STATE), next to the reports.
import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { chromium } from 'playwright'
import { appStore } from './sources/appstore.mjs'
import { play } from './sources/play.mjs'
import { github } from './sources/github.mjs'
import { web } from './sources/web.mjs'
import { policy } from './sources/policy.mjs'
import { changes, remember, snapshot } from './changes.mjs'

const args = process.argv.slice(2), dry = args.includes('--dry-run'), only = args.filter((a) => a !== '--dry-run')
const root = new URL('../', import.meta.url)
const STATE = process.env.SCRUTINY_STATE ?? join(homedir(), '.local/state/scrutiny-watch')
const PING_FILE = join(homedir(), '.config/scrutiny-watch/ping-url') // a healthchecks.io URL; no file, no ping
const read = (path) => readFileSync(new URL(path, root), 'utf8')
const day = new Date().toISOString().slice(0, 10)

const ids = readdirSync(new URL('sheets/', root)).filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3))
for (const id of only) if (!ids.includes(id)) { console.error(`no sheet for ${id}`); process.exit(1) }

function baseline(id) {
  const saved = join(STATE, `${id}.json`)
  if (existsSync(saved)) return JSON.parse(readFileSync(saved, 'utf8'))
  const files = readdirSync(new URL(`data/${id}/`, root)).sort()
  const last = (re) => files.filter((f) => re.test(f)).at(-1)
  const json = last(/^\d{4}-\d\d-\d\d\.json$/), text = last(/^\d{4}-\d\d-\d\d-privacy\.txt$/)
  return json ? snapshot(JSON.parse(read(`data/${id}/${json}`)), text && read(`data/${id}/${text}`)) : null
}

async function look(browser, cfg, wanted = null) {
  const got = {}, errors = {}
  const step = async (name, fn) => {
    if (wanted && !wanted.has(name)) return
    try { got[name] = await fn() } catch (e) { errors[name] = String(e?.message ?? e).split('\n')[0] }
  }
  if (cfg.appStore) await step('appStore', () => appStore(cfg.appStore))
  if (cfg.repo) await step('github', () => github(cfg.repo, { commits: false })) // two calls each: GitHub allows 60 an hour
  if (cfg.play) await step('play', () => play(browser, cfg.play))
  if (cfg.website) await step('web', () => web(browser, cfg.website))
  const policyUrl = cfg.privacyPolicy ?? got.play?.privacyPolicy
  if (policyUrl) await step('policy', () => policy(browser, policyUrl, cfg.policySelector))
  const now = snapshot(got)
  for (const k of Object.keys(got)) if (!now[k]) errors[k] ??= 'answered with an error or an anti-bot page'
  return { now, errors }
}

async function check(browser, id) {
  const cfg = JSON.parse(read(`clients/${id}.json`)), sheet = read(`sheets/${id}.md`), before = baseline(id)
  const first = await look(browser, cfg)
  let { now, errors } = first
  if (!before) return { id, name: cfg.name, sheet, now: remember(null, now), errors, changes: [], versions: [], hosts: [] }
  let found = changes(before, now, sheet)
  if (found.changes.length) { // look twice: a page that loaded badly or a passing host is not a change
    const again = await look(browser, { ...cfg, repo: undefined }) // GitHub's calls are counted, and its answers are not flaky
    const second = { ...again.now, github: now.github }
    const confirmed = new Set(changes(before, second, sheet).changes.map((c) => JSON.stringify(c)))
    const kept = found.changes.filter((c) => confirmed.has(JSON.stringify(c)))
    const doubtful = found.changes.length - kept.length
    if (doubtful) errors['second look'] = `${doubtful} change(s) not seen again, left out`
    // Google Play shuffles its sections on every visit, so the looks are compared by what they say; the website, exactly (its hosts are handled below)
    const same = (k) => k === 'web' || !now[k] || !second[k] ? JSON.stringify(now[k]) === JSON.stringify(second[k]) : !changes({ [k]: now[k] }, { [k]: second[k] }).changes.length
    // what was not confirmed is not remembered either, so that a real change is reported next time
    now = Object.fromEntries(Object.keys(now).map((k) => [k, same(k) ? now[k] : null]))
    if (first.now.web && second.web && !now.web) {
      const alike = ['site', 'cookies', 'headers'].every((k) => JSON.stringify(first.now.web[k]) === JSON.stringify(second.web[k]))
      // only the hosts differ, as on any page with a feed: a host is known once seen in both looks, and gone once missing from both
      const [a, b] = [first.now.web.hosts, second.web.hosts]
      if (alike) now.web = { ...second.web, hosts: [...new Set([...a, ...b])].sort(), known: a.filter((h) => b.includes(h)) }
    }
    found = { ...found, changes: kept }
  }
  return { id, name: cfg.name, sheet, now: remember(before, now), errors, ...found }
}

const MAX_LINES = 40
function report(results) {
  const changed = results.filter((r) => r.changes.length)
  const dated = (r) => r.sheet.match(/^\*(Checked on [^.]*)\./m)?.[1] ?? 'no date'
  const out = [`# Scrutiny watch, ${day}`, '', `${results.length} clients looked at, ${changed.length} with changes to check against their sheet.`]
  for (const r of changed) {
    out.push('', `## ${r.name}`, '', `Sheet: sheets/${r.id}.md (${dated(r)})`, '')
    for (const c of r.changes) {
      out.push(`- ${c.what}`)
      if (c.detail) out.push('', ...c.detail.slice(0, MAX_LINES).map((l) => `      ${l}`), ...(c.detail.length > MAX_LINES ? [`      (${c.detail.length - MAX_LINES} more lines)`] : []), '')
    }
  }
  const list = (title, rows) => { if (rows.length) out.push('', `## ${title}`, '', ...rows) }
  list('New versions', results.filter((r) => r.versions.length).map((r) => `- ${r.name}: ${r.versions.join('; ')}`))
  list('Other hosts the websites contact (relays and image hosts change with the feed)', results.filter((r) => r.hosts.length).map((r) => `- ${r.name}, ${r.hosts.join('; ')}`))
  list('Could not be read', results.flatMap((r) => Object.entries(r.errors).map(([k, e]) => `- ${r.name}, ${k}: ${e}`)))
  return out.join('\n') + '\n'
}

async function ping(path, body) {
  if (dry || !existsSync(PING_FILE)) return
  try { await fetch(readFileSync(PING_FILE, 'utf8').trim() + path, { method: 'POST', body, signal: AbortSignal.timeout(10_000) }) } catch { /* the check itself warns when pings stop */ }
}
const save = (path, text) => { writeFileSync(`${path}.tmp`, text); renameSync(`${path}.tmp`, path) }

try {
  const browser = await chromium.launch(), results = []
  try { for (const id of only.length ? only : ids) results.push(await check(browser, id)) } finally { await browser.close() }
  const text = report(results)
  if (!dry) {
    mkdirSync(join(STATE, 'reports'), { recursive: true })
    save(join(STATE, 'reports', `${day}.md`), text) // the report first: if saving the rest fails, the changes are reported again
    for (const r of results) save(join(STATE, `${r.id}.json`), JSON.stringify(r.now, null, 1) + '\n')
  }
  console.log(text)
  await ping('', text.split('\n')[2])
} catch (e) {
  console.error(e)
  await ping('/fail', String(e?.message ?? e))
  process.exitCode = 1
}
