const names = (mods, keep = () => true) => {
  const s = new Set()
  for (const path of Object.keys(mods)) {
    const parts = path.split('/')
    const name = (parts.pop() || '').replace('.svg', '')
    if (keep(name, parts.pop())) s.add(name)
  }
  return s
}
export const INTERFACE_NAMES = names(import.meta.glob('./kol-icon-set-interface/**/*.svg'))
export const EDITOR_NAMES = names(import.meta.glob('./kol-icon-set-editor/**/*.svg'))
export const SIGNAL_NAMES = names(import.meta.glob('./kol-icon-set-signal/**/*.svg'))
export const EXTERNAL_NAMES = names(import.meta.glob('./kol-icon-set-external/**/*.svg'))

export const setOf = (name) => (INTERFACE_NAMES.has(name) ? 'interface' : EDITOR_NAMES.has(name) ? 'editor' : SIGNAL_NAMES.has(name) ? 'signal' : EXTERNAL_NAMES.has(name) ? 'external' : null)

