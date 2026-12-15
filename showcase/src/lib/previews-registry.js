/**
 * One-file previews — the shadcn model, adapted to Vite.
 *
 * Each preview is a real file in ../previews/<Component>.jsx (default export). We glob
 * the folder twice:
 *   - as modules → the Component to RENDER (Preview tab)
 *   - as ?raw     → the file's exact source string to SHOW (Code tab)
 * So the preview and the code are literally the same file — they can't drift.
 * import.meta.glob is the auto-index (no build step, like shadcn's registry).
 * This is the single preview source of truth (the old render + hand-typed `code`
 * lib/previews.jsx has been retired).
 */

const modules = import.meta.glob('../previews/*.jsx', { eager: true })
const sources = import.meta.glob('../previews/*.jsx', { eager: true, query: '?raw', import: 'default' })

const keyOf = (path) => (path.split('/').pop() || '').replace('.jsx', '')

export const PREVIEWS = Object.fromEntries(
  Object.entries(modules).map(([path, mod]) => [
    keyOf(path),
    { name: keyOf(path), Component: mod.default, Card: mod.Card || null, source: sources[path], stage: mod.stage || 'hug',
      examples: mod.examples || null,
      showAll: mod.showAll || 'add', variants: mod.variants || null, tones: mod.tones || null, sizes: mod.sizes || null, aligns: mod.aligns || null, props: mod.props || null, states: mod.states || null, picker: mod.picker || null,
      frame: mod.frame || false },
  ]),
)
