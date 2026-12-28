import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'

export { DEFAULT_URL, BadKey, fetchPulse } from './read.js'

const file = () => join(homedir(), '.cache', 'kol-pulse', 'settings.json')

/** The period, comparison, number and colours of the last run. */
export function loadSettings() {
  try { return JSON.parse(readFileSync(file(), 'utf8')) } catch { return {} }
}

/** Keeps them for the next run. */
export function saveSettings(settings) {
  try { mkdirSync(join(file(), '..'), { recursive: true }); writeFileSync(file(), JSON.stringify(settings)) } catch { return }
}
