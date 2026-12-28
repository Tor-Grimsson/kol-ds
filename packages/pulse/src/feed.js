import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'

export { DEFAULT_URL, BadKey, fetchPulse } from './read.js'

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
