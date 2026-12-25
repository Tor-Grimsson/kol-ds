import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'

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
  const headers = { 'user-agent': 'kol-pulse' }
  if (key) headers.authorization = `Bearer ${key}`
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(10000) })
  if (res.status === 401 || res.status === 403) throw new BadKey('that key is not valid')
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json()
}

const cacheFile = (host) => join(homedir(), '.cache', 'kol-pulse', `${host.replace(/[^\w.-]/g, '_')}.json`)

/** The readings kept for this host, the last 500. */
export function loadHistory(host) {
  try { return JSON.parse(readFileSync(cacheFile(host), 'utf8')).slice(-500) } catch { return [] }
}

/** Keeps the last 500 readings for this host. */
export function saveHistory(host, history) {
  const f = cacheFile(host)
  try { mkdirSync(join(f, '..'), { recursive: true }); writeFileSync(f, JSON.stringify(history.slice(-500))) } catch { return }
}
