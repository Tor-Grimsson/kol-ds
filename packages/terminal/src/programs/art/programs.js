import { figletLines, FONTS, DEFAULT_FONT } from '../../figlet.js'
import { RAMPS, toAscii } from './ascii.js'

const fontNamed = (name) => Object.keys(FONTS).find((f) => f.toLowerCase() === String(name).toLowerCase())

export async function figlet(argv, io) {
  const args = argv.slice(1)
  if (args[0] === '-l') {
    for (const f of Object.keys(FONTS)) io.out(f === DEFAULT_FONT ? `${f} (default)` : f)
    return 0
  }
  let font = DEFAULT_FONT
  const f = args.indexOf('-f')
  if (f >= 0) {
    const named = fontNamed(args[f + 1] ?? '')
    if (!named) { io.err(`figlet: no font ${args[f + 1] ?? ''}. figlet -l lists them`); return 1 }
    font = named
    args.splice(f, 2)
  }
  const text = args.length ? args.join(' ') : (io.stdin ?? []).join(' ')
  if (!text.trim()) { io.err(`usage: ${figlet.help.usage}`); return 1 }
  const lines = await figletLines(text, font, { width: io.env?.cols })
  lines.forEach((l) => io.out(l))
  return 0
}
figlet.help = {
  line: 'big banner text in a figlet font',
  usage: 'figlet [-f font] <text>   figlet -l lists the fonts',
}

const isUrl = (s) => /^(https?:|data:image\/|blob:)/i.test(s)

function loadImage(src, signal) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    const stop = () => { img.src = ''; reject(new Error('stopped')) }
    signal?.addEventListener('abort', stop, { once: true })
    img.onload = () => { signal?.removeEventListener('abort', stop); resolve(img) }
    img.onerror = () => { signal?.removeEventListener('abort', stop); reject(new Error(`cannot load ${src.slice(0, 60)}`)) }
    img.src = src
  })
}

export async function img(argv, io) {
  const args = argv.slice(1)
  let cols = io.env?.cols ?? 80
  let ramp = 'classic'
  const take = (flag) => { const i = args.indexOf(flag); if (i < 0) return null; const v = args[i + 1]; args.splice(i, 2); return v ?? '' }
  const w = take('-w')
  if (w != null) {
    cols = Number(w)
    if (!Number.isInteger(cols) || cols < 4 || cols > 400) { io.err('img: -w takes a width from 4 to 400'); return 1 }
  }
  const r = take('-r')
  if (r != null) {
    if (!RAMPS[r]) { io.err(`img: no ramp ${r}. ramps: ${Object.keys(RAMPS).join(', ')}`); return 1 }
    ramp = r
  }
  const target = args[0]
  if (!target) { io.err(`usage: ${img.help.usage}`); return 1 }
  if (typeof document === 'undefined') { io.err('img: needs a browser'); return 1 }
  let src = target
  if (!isUrl(target)) {
    try { src = String(await io.fs.read(target, { env: io.env })).trim() } catch (e) { io.err(`img: ${e.message}`); return 1 }
    if (!isUrl(src)) { io.err(`img: ${target} holds no image (a data URL or a link)`); return 1 }
  }
  let picture
  try { picture = await loadImage(src, io.signal) } catch (e) {
    if (io.signal?.aborted) return 130
    io.err(`img: ${e.message}`); return 1
  }
  const text = toAscii(picture, cols, RAMPS[ramp])
  if (!text) { io.err(`img: ${target} will not share its pixels (no CORS), so it cannot be drawn`); return 1 }
  text.replace(/\n$/, '').split('\n').forEach((l) => io.out(l))
  return 0
}
img.help = {
  line: 'an image as ASCII at the terminal\'s width',
  usage: `img <file|url> [-w cols] [-r ramp]   ramps: ${Object.keys(RAMPS).join(', ')}`,
}
