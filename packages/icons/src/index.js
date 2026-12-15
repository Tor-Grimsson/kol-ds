/**
 * Icons Index
 *
 * Export IconLoader component and icon registry.
 * Usage: <IconLoader name="arrow-up" size={16} />
 *
 * TWO SETS (2026-08-28). `kol-icon-set-interface` (named `kol-icon-set-v1` until 2026-09-30 — user:
 * "icons v1 is a terrible icon set name") is the general set — app chrome,
 * navigation, files, media. `kol-icon-set-signal` is the signal-flow set:
 * waveforms, filters, logic gates, dither patterns, shapers, ramps, transport,
 * cables, color harmony — drawn for instrument surfaces (kol-mirror's rack,
 * kol-fxr's labs) rather than for chrome. Two sets rather than 101 more glyphs
 * in v1: a rack app takes both, a website takes v1 and carries none of it.
 *
 * The NAME MAP IS FLAT across both — one name, one glyph — so a set cannot
 * redraw a name another set already ships. Twelve rack drawings collided with
 * v1 (`chevron-*`, `nav-*`, `dith-flow`, `ptrn-checker`, `ptrn-dot`) and were
 * left out rather than shipped to win silently.
 *
 * The legacy stroke/solid/svg/svg-web trees were removed 0.8.0 (2026-07-28) —
 * consumers register their own SVGs via registerIcons() or promote a glyph.
 */

export { default as IconLoader, default as Icon, registerIcons, RENAMED_ICONS, ALIASES as KOL_ICON_ALIASES } from './IconLoader.jsx';
import { RENAMED_ICONS, ALIASES } from './IconLoader.jsx';
import CUTS from './cuts.json';
import TAGS from './tags.json';
export const KOL_ICON_TAGS = TAGS
export const getTags = (name) => TAGS[name] ?? []

export const KOL_ICON_SET_INTERFACE = (() => {
  const idx = {}
  for (const p of Object.keys(import.meta.glob('./kol-icon-set-interface/**/*.svg'))) {
    const parts = p.split('/')
    const name = (parts.pop() || '').replace('.svg', '')
    const group = parts.pop() || 'misc'
    ;(idx[group] ||= []).push(name)
  }
  for (const g of Object.values(idx)) g.sort()
  return idx
})()

export const KOL_ICON_SET_INTERFACE_NAMES = Object.values(KOL_ICON_SET_INTERFACE).flat().sort()

export const KOL_ICON_SET_EDITOR = (() => {
  const idx = {}
  for (const p of Object.keys(import.meta.glob('./kol-icon-set-editor/**/*.svg'))) {
    const parts = p.split('/')
    const name = (parts.pop() || '').replace('.svg', '')
    const group = parts.pop() || 'misc'
    ;(idx[group] ||= []).push(name)
  }
  for (const g of Object.values(idx)) g.sort()
  return idx
})()

export const KOL_ICON_SET_EDITOR_NAMES = Object.values(KOL_ICON_SET_EDITOR).flat().sort()

export const KOL_ICON_SET_SIGNAL = (() => {
  const idx = {}
  for (const p of Object.keys(import.meta.glob('./kol-icon-set-signal/**/*.svg'))) {
    const parts = p.split('/')
    const name = (parts.pop() || '').replace('.svg', '')
    const group = parts.pop() || 'misc'
    ;(idx[group] ||= []).push(name)
  }
  for (const g of Object.values(idx)) g.sort()
  return idx
})()

export const KOL_ICON_SET_SIGNAL_NAMES = Object.values(KOL_ICON_SET_SIGNAL).flat().sort()

export const KOL_ICON_SET_EXTERNAL = (() => {
  const idx = {}
  for (const p of Object.keys(import.meta.glob('./kol-icon-set-external/**/*.svg'))) {
    const parts = p.split('/')
    const name = (parts.pop() || '').replace('.svg', '')
    const group = parts.pop() || 'misc'
    ;(idx[group] ||= []).push(name)
  }
  for (const g of Object.values(idx)) g.sort()
  return idx
})()

export const KOL_ICON_SET_EXTERNAL_NAMES = Object.values(KOL_ICON_SET_EXTERNAL).flat().sort()

const metaOf = (index, set) => Object.fromEntries(
  Object.entries(index).flatMap(([group, names]) => names.map((name) => [name, { group, set, cut: CUTS[name] ?? 'stroke' }])),
)
export const KOL_ICON_SET_INTERFACE_META = metaOf(KOL_ICON_SET_INTERFACE, 'interface')
export const KOL_ICON_SET_EDITOR_META = metaOf(KOL_ICON_SET_EDITOR, 'editor')
export const KOL_ICON_SET_SIGNAL_META = metaOf(KOL_ICON_SET_SIGNAL, 'signal')
export const KOL_ICON_SET_EXTERNAL_META = metaOf(KOL_ICON_SET_EXTERNAL, 'external')
export const KOL_ICON_META = { ...KOL_ICON_SET_EXTERNAL_META, ...KOL_ICON_SET_SIGNAL_META, ...KOL_ICON_SET_EDITOR_META, ...KOL_ICON_SET_INTERFACE_META }
export const getCut = (name) => KOL_ICON_META[name]?.cut ?? null
export const getSet = (name) => KOL_ICON_META[name]?.set ?? null

export const ICONS = KOL_ICON_SET_INTERFACE;
export const ALL_ICONS = [...new Set([...KOL_ICON_SET_INTERFACE_NAMES, ...KOL_ICON_SET_EDITOR_NAMES, ...KOL_ICON_SET_SIGNAL_NAMES])].sort();

export const hasIcon = (name) => ALL_ICONS.includes(RENAMED_ICONS[name] ?? ALIASES[name] ?? name);

export const getCategory = (name) => {
  for (const [category, icons] of Object.entries({ ...KOL_ICON_SET_INTERFACE, ...KOL_ICON_SET_EDITOR })) {
    if (icons.includes(name)) {
      return category;
    }
  }
  return null;
};
