import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'

/** Saved queries and history in one file under ~/.config/kol-database, as `{ getItem, setItem }`. */
export function fileStore() {
  const folder = join(process.env.XDG_CONFIG_HOME || join(homedir(), '.config'), 'kol-database')
  const file = join(folder, 'queries.json')
  const read = () => { try { return JSON.parse(readFileSync(file, 'utf8')) } catch { return {} } }
  return {
    getItem: (key) => read()[key] ?? null,
    setItem(key, value) {
      mkdirSync(folder, { recursive: true })
      writeFileSync(file, JSON.stringify({ ...read(), [key]: value }), { mode: 0o600 })
    },
  }
}
