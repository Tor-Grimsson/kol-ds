import { slugOf } from '../catalog.js'

const MODS = import.meta.glob('./layouts/*.jsx', { eager: true })
const RAW = import.meta.glob('./layouts/*.jsx', { query: '?raw', import: 'default', eager: true })

const PEERS = {
  '@kolkrabbi/kol-database': ['@kolkrabbi/kol-component', '@kolkrabbi/kol-icons'],
  '@kolkrabbi/kol-component': ['@kolkrabbi/kol-icons'],
  '@kolkrabbi/kol-shell': ['@kolkrabbi/kol-component', '@kolkrabbi/kol-framework', '@kolkrabbi/kol-icons'],
}

/** A block by its name on the site: its sentence, the layout itself, its code and the line that installs what it imports. */
export function blockOf(name) {
  const slug = slugOf(name)
  const path = `./layouts/${slug}.jsx`
  if (!MODS[path]) return null
  const code = RAW[path].replace(/^export const text = .*\n+/m, '').trim()
  const used = [...new Set([...code.matchAll(/from '(@kolkrabbi\/[a-z-]+)'/g)].map((m) => m[1]))]
  const pkgs = [...new Set([...used, ...used.flatMap((p) => PEERS[p] ?? []), '@kolkrabbi/kol-theme'])]
  return { slug, text: MODS[path].text, Block: MODS[path].default, code, install: `pnpm add ${pkgs.join(' ')}` }
}

/** The block a view address names, by its slug. */
export const blockAt = (slug) => (MODS[`./layouts/${slug}.jsx`] ? MODS[`./layouts/${slug}.jsx`].default : null)
