import { test } from 'node:test'
import assert from 'node:assert/strict'
import { changes, remember, snapshot } from '../src/changes.mjs'

const web = (over = {}) => ({ title: 'App', status: 200, finalUrl: 'https://app.example/', thirdParty: [], websockets: [], cookies: [], headers: {}, ...over })
const host = (h) => ({ host: h, thirdParty: true })
const what = (a, b, sheet) => changes(snapshot(a), snapshot(b), sheet).changes.map((c) => c.what)

test('nothing changed, nothing reported', () => {
  const s = { appStore: { found: true, seller: 'X', version: '1' }, github: { found: true, license: 'MIT' }, web: web(), policy: { status: 200, text: 'We keep nothing.' } }
  assert.deepEqual(changes(snapshot(s), snapshot(s)), { changes: [], versions: [], hosts: [] })
})

test('a source that could not be read is not a change, and the last good copy is kept', () => {
  const good = snapshot({ github: { found: true, license: 'MIT' }, web: web(), policy: { status: 200, text: 'a' } })
  for (const bad of [{}, { web: web({ title: 'Just a moment...' }), policy: { status: 503, text: 'error' } }, { web: web({ status: 502 }), policy: { status: 200, text: ' ' } }]) {
    assert.deepEqual(changes(good, snapshot(bad)).changes, [])
    assert.equal(remember(good, snapshot(bad)).github.license, 'MIT')
    assert.deepEqual(remember(good, snapshot(bad)).policy, good.policy)
  }
})

test('a repository, a listing or a policy that is gone is reported', () => {
  assert.deepEqual(what({ appStore: { found: true }, github: { found: true }, policy: { status: 200, text: 'a' } }, { appStore: { found: false }, github: { found: false }, policy: { status: 404, text: 'Not found' } }),
    ['App Store: no longer there', 'Repository: no longer there', 'Privacy policy: no longer there'])
})

test('policy: only the lines that changed, not a build date', () => {
  const { changes: [c, ...rest] } = changes(snapshot({ policy: { status: 200, text: 'One\nTwo\nBuild: 2026-11-22' } }), snapshot({ policy: { status: 200, text: 'One\n\nThree\nBuild: 2026-12-21' } }))
  assert.deepEqual(c.detail, ['- Two', '+ Three'])
  assert.equal(rest.length, 0)
})

test('website: trackers are changes, other hosts are listed apart, nonces are ignored', () => {
  const csp = (n) => ({ 'content-security-policy': `script-src 'nonce-${n}'` })
  const a = snapshot({ web: web({ thirdParty: [host('img.example'), host('cdn.sentry.io')], headers: csp('a') }) })
  const b = snapshot({ web: web({ thirdParty: [host('other.example'), host('www.google-analytics.com')], headers: csp('b') }) })
  const r = changes(a, b, 'It loads pictures from img.example.')
  assert.deepEqual(r.changes.map((c) => c.what), ['Website: contacts www.google-analytics.com, new', 'Website: no longer contacts cdn.sentry.io'])
  assert.deepEqual(r.hosts, ['new: other.example', 'named in the sheet, not contacted this time: img.example'])
})

test('a host seen once stays known', () => {
  const one = snapshot({ web: web({ thirdParty: [host('a.example')] }) }), none = snapshot({ web: web() })
  assert.deepEqual(changes(remember(one, none), one).hosts, [])
})

test('Google Play: the menu around the declaration is not part of it, and a legal name is not repeated', () => {
  const p = (text, legalName) => ({ play: { found: true, legalName, dataSafety: { text } } })
  assert.deepEqual(what(p(['Kids', 'App', 'Data safety', 'No data collected'], 'A'), p(['Kids', 'Shop devices', 'App', 'Data safety', 'No data collected', 'Google Play', 'Play Pass'], 'A')), [])
  assert.deepEqual(snapshot(p(['Shop devices', 'Data safety', 'No data collected', 'Google Play'])).play.safety, ['No data collected'])
  const w = what(p(['No data collected'], 'Jane Roe'), p(['Data collected'], 'John Doe'))
  assert.equal(w.length, 2)
  assert.doesNotMatch(w.join(), /Roe|Doe/)
})

test('new versions are listed apart', () => {
  const r = changes(snapshot({ github: { found: true, latestRelease: { tag: 'v1' } } }), snapshot({ github: { found: true, latestRelease: { tag: 'v2' } } }))
  assert.deepEqual(r, { changes: [], versions: ['GitHub v1 → v2'], hosts: [] })
})

test('website: the ad hosts of a YouTube player in the feed are not the site\'s', () => {
  const visit = (...hosts) => snapshot({ web: web({ thirdParty: hosts.map((host) => ({ host, thirdParty: true })) }) })
  assert.deepEqual(changes(visit(), visit('www.youtube.com', 'static.doubleclick.net')).changes, [])
  assert.deepEqual(changes(visit(), visit('static.doubleclick.net')).changes.map((c) => c.what), ['Website: contacts static.doubleclick.net, new'])
})
