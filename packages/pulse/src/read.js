export const DEFAULT_URL = 'https://metric.kolkrabbi.io/api/pulse'

/** The error a refused key throws, so the caller can say so and exit 1. */
export class BadKey extends Error {}

/**
 * One reading of the feed.
 * @param {string} url  the feed
 * @param {string} [key]  sent as a Bearer token
 * @returns {Promise<object>} `{ at, today, live, week: { visitors, before }, apps, deploys }`
 */
export async function fetchPulse(url, key) {
  const headers = typeof document === 'undefined' ? { 'user-agent': 'kol-pulse' } : {}
  if (key) headers.authorization = `Bearer ${key}`
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(10000) })
  if (res.status === 401 || res.status === 403) throw new BadKey('that key is not valid')
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json()
}
