
const mac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform)
const ALT = mac ? 'Option' : 'Alt'

export const KEYMAP = [
  { id: 'toggle', scope: 'global', alt: true, code: 'KeyL', label: `${ALT}+L`, about: 'the terminal: opens it, takes focus, closes it' },
  { id: 'full', scope: 'global', alt: true, code: 'KeyF', label: `${ALT}+F`, about: 'the terminal over the whole screen, and back', open: true },
  { id: 'link', scope: 'global', alt: true, code: 'KeyO', label: `${ALT}+O`, about: 'open the last link the terminal printed', open: true },
  { id: 'stop', scope: 'prompt', ctrl: true, code: 'KeyC', label: 'Ctrl+C', about: 'stop what runs, or drop the line (with text selected it copies)' },
  { id: 'clear', scope: 'prompt', ctrl: true, code: 'KeyL', label: 'Ctrl+L', about: 'clear the screen' },
  { id: 'search', scope: 'prompt', ctrl: true, code: 'KeyR', label: 'Ctrl+R', about: 'search what you typed before; again for older' },
  { id: 'home', scope: 'prompt', ctrl: true, code: 'KeyA', label: 'Ctrl+A', about: 'to the start of the line' },
  { id: 'end', scope: 'prompt', ctrl: true, code: 'KeyE', label: 'Ctrl+E', about: 'to the end of the line' },
  { id: 'cutStart', scope: 'prompt', ctrl: true, code: 'KeyU', label: 'Ctrl+U', about: 'cut to the start of the line' },
  { id: 'cutEnd', scope: 'prompt', ctrl: true, code: 'KeyK', label: 'Ctrl+K', about: 'cut to the end of the line' },
  { id: 'cutWord', scope: 'prompt', ctrl: true, code: 'KeyW', label: 'Ctrl+W', about: 'cut the word before the cursor' },
  { id: 'yank', scope: 'prompt', ctrl: true, code: 'KeyY', label: 'Ctrl+Y', about: 'put back what Ctrl+U, K or W cut' },
  { id: 'complete', scope: 'prompt', key: 'Tab', label: 'Tab', about: 'complete a command, a slug or a path; twice lists the choices' },
  { id: 'older', scope: 'prompt', key: 'ArrowUp', label: '↑ ↓', about: 'what you typed before, kept between visits' },
  { id: 'newer', scope: 'prompt', key: 'ArrowDown', label: '', about: '' },
]

export function matches(e, k) {
  if (!!k.alt !== e.altKey || !!k.ctrl !== e.ctrlKey || e.metaKey || e.shiftKey) return false
  return k.code ? e.code === k.code : e.key === k.key
}
export const keyFor = (e, scope, table = KEYMAP) => table.find((k) => k.scope === scope && matches(e, k))

export const keyRows = (table = KEYMAP) => table.filter((k) => k.label).map((k) => [k.label, k.about])
