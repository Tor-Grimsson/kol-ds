/**
 * consumer-roots.mjs — the repos the miners read (extract-usage, extract-tokens).
 *
 * The estate's layout moved again (2026-12-06): the `kol-apps/` folder that held the app repos is gone, and each app is
 * its own `kol-*` repo beside this one (kol-fxr, kol-mirror, kol-monitor, kol-atlas, …). The two miners named `kol-apps`
 * by hand, hard-failed on it, and the three mined files went stale while naming exports that had been dropped. So the
 * list is read from disk, the way validate-retirements reads the estate: every `kol-*` folder beside this repo.
 *
 * The guard the hand-written list existed for stays: kol-website must be there and so must at least one other repo, or
 * the miner stops instead of writing an empty index over the real one (2026-07-15 audit).
 */
import { readdirSync, existsSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { homedir } from 'node:os'

export const DEV = join(homedir(), 'dev/projects')

export const SKIP_DIRS = new Set(['node_modules', 'dist', '.git', '.vite', 'build', '.next', 'coverage', '_local', '_tmp', '_parked', 'src-tauri'])

/* Repos frozen on the versions they have pinned (his ruling in each): they follow no release, so nothing waits on them. */
export const FROZEN = new Set(['kol-atlas'])

export function consumerRoots(who) {
  const roots = readdirSync(DEV)
    .filter((d) => d.startsWith('kol-') && d !== 'kol-ds-ui' && !FROZEN.has(d) && statSync(join(DEV, d)).isDirectory())
    .sort()
    .map((path) => ({ path, kind: 'app', abs: join(DEV, path) }))
  if (!existsSync(join(DEV, 'kol-website')) || roots.length < 2) {
    console.error(`${who}: consumer roots MISSING under ${DEV} (found: ${roots.map((r) => r.path).join(', ') || 'none'}) — kol-website and one other kol-* repo are the floor.`)
    process.exit(1)
  }
  return roots
}
