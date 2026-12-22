// What changed about a client between two snapshots, limited to what can make its fact sheet out of date. No network here: watch.mjs
// takes the snapshots. A source that could not be read is null in a snapshot and is never taken for a change.

const lines = (t) => t.split('\n').map((l) => l.replace(/\s+/g, ' ').trim()).filter(Boolean)
const steady = (h) => h?.replace(/'nonce-[^']+'/g, "'nonce-…'") ?? null // a nonce is new on every visit
// Hosts that measure visitors, show ads or collect errors: the ones a sheet is about. The rest (relays, image hosts) change with the feed.
export const TRACKER = /sentry|google-analytics|googletagmanager|doubleclick|googlesyndication|cloudflareinsights|crashlytics|firebase|posthog|plausible|umami|matomo|mixpanel|amplitude|segment\.(io|com)|datadog|bugsnag|hotjar|clarity\.ms|facebook|(^|\.)pa\.v0l\.io$/i
const PLAY_ICON = /^(expand_more|info)$/
const NOISE = /^Build: \d{4}-\d\d-\d\d$/ // a build date printed under a policy
const CHALLENGE = /^(just a moment|attention required|access denied|un momento)/i // an anti-bot page: not the app

// The page has the store's menu above the "Data safety" heading and again below the declaration, from a line that says "Google Play".
function declaration(text = []) {
  const t = text.slice(text.indexOf('Data safety') + 1), end = t.indexOf('Google Play')
  return (end < 0 ? t : t.slice(0, end)).filter((l) => !PLAY_ICON.test(l))
}

// A YouTube video in the feed brings Google's ad hosts inside its own player, and is gone with the next note.
const outsidePlayers = (list) => list.some((h) => /(^|\.)youtube(-nocookie)?\.com$/.test(h)) ? list.filter((h) => !/(^|\.)doubleclick\.net$/.test(h)) : list

/** Turns what the sources return (or a data/<client>/<date>.json) into the few fields that are compared. */
export function snapshot({ appStore, play, github, web, policy }, policyText = policy?.text) {
  const hosts = (list) => (list ?? []).filter((h) => h.thirdParty).map((h) => h.host)
  return {
    appStore: appStore ? { found: appStore.found, seller: appStore.seller ?? null, version: appStore.version ?? null } : null,
    play: play ? { found: play.found, developer: play.developer ?? null, legalName: play.legalName ?? null, policyUrl: play.privacyPolicy ?? null, updated: play.updated ?? null, safety: declaration(play.dataSafety?.text) } : null,
    github: github ? { found: github.found, license: github.license ?? null, archived: github.archived ?? false, release: github.latestRelease?.tag ?? null } : null,
    web: web && !CHALLENGE.test(web.title ?? '') && !(web.status >= 400) ? {
      site: new URL(web.finalUrl).host,
      hosts: outsidePlayers([...new Set([...hosts(web.thirdParty), ...hosts(web.websockets)])].sort()),
      cookies: [...new Set((web.cookies ?? []).filter((c) => !c.thirdParty).map((c) => c.name))].sort(), // the site's own; the others come with their host
      headers: Object.fromEntries(Object.entries(web.headers ?? {}).map(([k, v]) => [k, steady(v)])),
    } : null,
    policy: policy && [404, 410].includes(policy.status) ? { found: false, lines: [] }
      : policy && !(policy.status >= 400) && policyText?.trim() ? { found: true, lines: lines(policyText).filter((l) => !NOISE.test(l)) } : null,
  }
}

const added = (a, b) => { const had = new Set(a); return b.filter((x) => !had.has(x)) }
const quote = (x) => (x === null || x === undefined ? 'none' : `"${x}"`)

/** The changes as { what, detail? } (they may make a sheet wrong); apart, what happens all the time: new versions and passing hosts. */
export function changes(before, now, sheet = '') {
  const out = [], versions = [], hosts = []
  const say = (what, detail) => out.push(detail?.length ? { what, detail } : { what })
  const both = (k) => before[k] && now[k] ? [before[k], now[k]] : [null, null]
  const existence = (a, b, name) => { if (a.found !== b.found) say(b.found ? `${name}: it is there again` : `${name}: no longer there`); return a.found && b.found }
  const field = (a, b, k, label) => { if (a[k] !== b[k]) say(`${label}: ${quote(a[k])} → ${quote(b[k])}`) }
  const text = (a, b, label) => {
    const minus = added(b, a), plus = added(a, b)
    if (minus.length || plus.length) say(label, [...minus.map((l) => `- ${l}`), ...plus.map((l) => `+ ${l}`)])
  }

  let [a, b] = both('appStore')
  if (a && existence(a, b, 'App Store')) {
    field(a, b, 'seller', 'App Store seller')
    if (a.version !== b.version) versions.push(`App Store ${a.version} → ${b.version}`)
  }
  ;[a, b] = both('play')
  if (a && existence(a, b, 'Google Play')) {
    field(a, b, 'developer', 'Google Play developer')
    if (a.legalName !== b.legalName) say('Google Play: the legal name shown under "About the developer" changed') // may be a person's: not repeated
    field(a, b, 'policyUrl', 'Google Play: privacy policy link')
    if (a.safety.length && b.safety.length) text(a.safety, b.safety, 'Google Play: "Data safety" changed')
    if (a.updated !== b.updated) versions.push(`Google Play updated ${b.updated}`)
  }
  ;[a, b] = both('github')
  if (a && existence(a, b, 'Repository')) {
    field(a, b, 'license', 'Repository licence')
    if (a.archived !== b.archived) say(b.archived ? 'Repository: archived' : 'Repository: no longer archived')
    if (a.release !== b.release) versions.push(`GitHub ${a.release ?? 'no release'} → ${b.release ?? 'no release'}`)
  }
  ;[a, b] = both('web')
  if (a) {
    field(a, b, 'site', 'Website: address it ends up at')
    const fresh = added(a.known ?? a.hosts, b.hosts), gone = added(b.hosts, a.hosts)
    for (const h of fresh.filter((h) => TRACKER.test(h))) say(`Website: contacts ${h}, new`)
    for (const h of gone.filter((h) => TRACKER.test(h))) say(`Website: no longer contacts ${h}`)
    const others = fresh.filter((h) => !TRACKER.test(h)), named = gone.filter((h) => !TRACKER.test(h) && sheet.includes(h))
    if (others.length) hosts.push(`new: ${others.join(', ')}`)
    if (named.length) hosts.push(`named in the sheet, not contacted this time: ${named.join(', ')}`)
    for (const c of added(a.cookies, b.cookies)) say(`Website: sets a cookie, ${c}`)
    for (const c of added(b.cookies, a.cookies)) say(`Website: no longer sets the cookie ${c}`)
    for (const k of Object.keys(b.headers)) {
      if (!(k in a.headers)) continue
      const [x, y] = [a.headers[k], b.headers[k]]
      if (k === 'content-security-policy' && x && y) text(x.split(';').map((d) => d.trim()), y.split(';').map((d) => d.trim()), `Website header ${k}`)
      else field(a.headers, b.headers, k, `Website header ${k}`)
    }
  }
  ;[a, b] = both('policy')
  if (a && existence(a, b, 'Privacy policy')) text(a.lines, b.lines, 'Privacy policy: the text changed')
  return { changes: out, versions, hosts }
}

/** What to compare with next time: the new snapshot, keeping the old one where a source could not be read, and every host ever seen. */
export function remember(before, now) {
  const next = Object.fromEntries(Object.keys(now).map((k) => [k, now[k] ?? before?.[k] ?? null]))
  if (next.web) next.web = { ...next.web, known: [...new Set([...(before?.web?.known ?? before?.web?.hosts ?? []), ...(now.web?.known ?? next.web.hosts)])].sort() }
  return next
}
