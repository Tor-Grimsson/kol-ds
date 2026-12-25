import figlet from 'figlet'

export const FONTS = {
  'ANSI Shadow': () => import('figlet/importable-fonts/ANSI Shadow.js'),
  'ANSI Regular': () => import('figlet/importable-fonts/ANSI Regular.js'),
  'Delta Corps Priest 1': () => import('figlet/importable-fonts/Delta Corps Priest 1.js'),
  Electronic: () => import('figlet/importable-fonts/Electronic.js'),
  Pagga: () => import('figlet/importable-fonts/Pagga.js'),
  Future: () => import('figlet/importable-fonts/Future.js'),
  'Calvin S': () => import('figlet/importable-fonts/Calvin S.js'),
  'Small Slant': () => import('figlet/importable-fonts/Small Slant.js'),
  Standard: () => import('figlet/importable-fonts/Standard.js'),
  Doom: () => import('figlet/importable-fonts/Doom.js'),
  'TG Gullhamrar': () => import('./fonts/tg-gullhamrar-12.js'),
  'TG Gullhamrar 8': () => import('./fonts/tg-gullhamrar-8.js'),
  'TG Gullhamrar 16': () => import('./fonts/tg-gullhamrar-16.js'),
}
export const DEFAULT_FONT = 'ANSI Shadow'

const loaded = new Set()
export async function loadFont(name = DEFAULT_FONT) {
  const font = FONTS[name] ? name : null
  if (!font) throw new Error(`no font ${name}. fonts: ${Object.keys(FONTS).join(', ')}`)
  if (!loaded.has(font)) { figlet.parseFont(font, (await FONTS[font]()).default); loaded.add(font) }
  return font
}

/** `text` drawn in a figlet font, as lines with the empty trailing rows dropped. */
export async function figletLines(text, font = DEFAULT_FONT, { width } = {}) {
  const f = await loadFont(font)
  const out = figlet.textSync(String(text), { font: f, width, whitespaceBreak: !!width })
  return out.replace(/\s+$/, '').split('\n').map((l) => l.replace(/\s+$/, ''))
}
