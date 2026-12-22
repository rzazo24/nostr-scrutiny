// The public repository: licence, when it was last changed, and its latest release, from GitHub's API (unauthenticated, 60 calls an hour).
// Only a 404 means "not there": any other error (the hourly limit, an outage) is thrown, never taken for a missing repository.
const api = async (path) => {
  const r = await fetch(`https://api.github.com/${path}`, { headers: { accept: 'application/vnd.github+json' } })
  if (r.ok) return r.json()
  if (r.status === 404) return null
  throw new Error(`GitHub answered ${r.status} for ${path}`)
}

export async function github(repo, { commits: withCommits = true } = {}) {
  const r = await api(`repos/${repo}`)
  if (!r) return { found: false, source: `https://github.com/${repo}` }
  const [release, commits] = await Promise.all([api(`repos/${repo}/releases/latest`), withCommits ? api(`repos/${repo}/commits?per_page=1&sha=${encodeURIComponent(r.default_branch)}`) : null])
  return {
    found: true,
    source: r.html_url,
    license: r.license?.spdx_id ?? null,
    archived: r.archived,
    created: r.created_at,
    lastPush: r.pushed_at,
    lastCommit: commits?.[0]?.commit?.committer?.date ?? null,
    latestRelease: release ? { tag: release.tag_name, date: release.published_at, url: release.html_url } : null,
    stars: r.stargazers_count,
  }
}
