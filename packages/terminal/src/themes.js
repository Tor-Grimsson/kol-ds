export const THEMES = [
  { id: 'kol', name: 'KOL', line: 'the page\'s own surface, light or dark' },
  { id: 'terminal', name: 'Terminal', line: 'white on black, a blue cursor' },
  { id: 'patchbay', name: 'Patch bay', line: 'cream on black, yellow signal' },
  { id: 'groovebox', name: 'Groovebox', line: 'ink on cream, deep orange' },
  { id: 'livecode', name: 'Live code', line: 'white on black, yellow lines' },
  { id: 'tui', name: 'TUI dashboard', line: 'teal boxes, orange accent' },
  { id: 'bluescreen', name: 'Blue screen', line: 'white on Strudel blue' },
]
export const DEFAULT_THEME = 'kol'
export const themeOf = (id) => THEMES.find((t) => t.id === id) ?? null
