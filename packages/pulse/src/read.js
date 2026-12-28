export const DEFAULT_URL = 'https://metric.kolkrabbi.io/api/pulse'

/** The error a refused key throws, so the caller can say so and exit 1. */
export class BadKey extends Error {}

/**
 * One reading of the feed.
 * @param {string} url  the feed
 * @param {string} [key]  sent as a Bearer token
 * @param {object} [query]  `{ view, range, compare, metric, app, filter: ['country:US'] }`; without it the feed answers its first, short form
 * @returns {Promise<object>} the view; an older feed answers `{ at, today, live, week, apps, deploys }` with no `view`
 */
export async function fetchPulse(url, key, query) {
  const headers = typeof document === 'undefined' ? { 'user-agent': 'kol-pulse' } : {}
  if (key) headers.authorization = `Bearer ${key}`
  const at = new URL(url)
  for (const [k, v] of Object.entries(query ?? {})) for (const one of [].concat(v ?? [])) if (one !== '') at.searchParams.append(k, one)
  const res = await fetch(at, { headers, signal: AbortSignal.timeout(20000) })
  if (res.status === 401) throw new BadKey('that key is not valid')
  if (!res.ok) {
    const said = await res.json().then((j) => j?.error, () => null)
    if (res.status === 403 && !said) throw new BadKey('that key is not valid')
    const e = new Error(said ?? `HTTP ${res.status}`)
    e.refused = res.status === 400 || res.status === 403
    throw e
  }
  return res.json()
}
