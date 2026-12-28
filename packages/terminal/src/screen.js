const E = (c) => `\x1b[${c}m`
/** The colours a program draws with, as ANSI codes: the terminal's own yellow, green, blue and red, dim, bold, and `lit` (the ink and the ground changed over). */
export const C = { y: '33', g: '32', b: '34', r: '31', dim: '90', bold: '1', lit: '7', off: '0' }

const CORNERS = { square: '┌┐└┘', round: '╭╮╰╯' }
const MARK = /\p{Mn}|\p{Me}|\p{Cf}/u
const CONTROL = /[\x00-\x1f\x7f-\x9f]/
const wide = (n) => n >= 0x1100 && (n <= 0x115f || (n >= 0x2e80 && n <= 0xa4cf) || (n >= 0xac00 && n <= 0xd7a3) || (n >= 0xf900 && n <= 0xfaff) || (n >= 0xfe30 && n <= 0xfe6f) || (n >= 0xff00 && n <= 0xff60) || (n >= 0xffe0 && n <= 0xffe6) || (n >= 0x1f300 && n <= 0x1faff) || (n >= 0x20000 && n <= 0x3fffd))

/** Text as cells: a wide character takes two (the second is empty), a mark joins the letter before it, and a control character is a space, so a value can never steer the terminal. */
export function cellsOf(text) {
  const out = []
  for (const ch of String(text)) {
    if (CONTROL.test(ch)) out.push(' ')
    else if (MARK.test(ch)) { if (out.length) out[out.length - 1] += ch }
    else { out.push(ch); if (wide(ch.codePointAt(0))) out.push('') }
  }
  return out
}

/** Text cut to `width` cells, with … when it was longer, and filled with spaces to it. `right` sets it against the right edge. */
export function fit(text, width, right = false) {
  if (width <= 0) return ''
  let cells = cellsOf(text)
  if (cells.length > width) {
    cells = cells.slice(0, width - 1)
    if (cells.length && wide(cells.at(-1).codePointAt(0) ?? 0)) cells[cells.length - 1] = ' '
    cells.push('…')
  }
  const gap = ' '.repeat(width - cells.length)
  return right ? gap + cells.join('') : cells.join('') + gap
}

/**
 * A screen of W×H cells. `put` writes text clipped to the screen and to `room`; `raw` puts a finished ANSI line on a row;
 * `box` draws a box with its title; `toString` gives the frame as ANSI.
 * @param {number} W
 * @param {number} H
 */
export function screen(W, H) {
  const rows = Array.from({ length: H }, () => Array.from({ length: W }, () => ({ ch: ' ', a: '' })))
  const put = (y, x, s, a = '', room = W - x - 1) => {
    if (y < 0 || y >= H) return
    const all = cellsOf(s), cells = all.slice(0, Math.max(0, Math.min(room, W - x)))
    if (cells.length < all.length && cells.length && all[cells.length] === '') cells[cells.length - 1] = ' '
    cells.forEach((ch, i) => { if (x + i >= 0 && x + i < W) rows[y][x + i] = { ch, a } })
  }
  const raw = (y, x, line) => { if (y >= 0 && y < H) rows[y][x] = { ch: line, a: 'raw' } }
  const box = (y, x, h, w, title, { corners = 'square', line = C.dim, ink = C.bold } = {}) => {
    if (h < 2 || w < 4) return
    const [tl, tr, bl, br] = CORNERS[corners]
    put(y, x, tl + '─'.repeat(w - 2) + tr, line, w)
    for (let i = 1; i < h - 1; i++) { put(y + i, x, '│', line, 1); put(y + i, x + w - 1, '│', line, 1) }
    put(y + h - 1, x, bl + '─'.repeat(w - 2) + br, line, w)
    if (title) put(y, x + 2, ` ${title} `, ink, w - 4)
  }
  const toString = () => rows.map((r) => {
    if (r[0]?.a === 'raw') return r[0].ch
    let out = '', cur = null
    for (const c of r) { if (c.a !== cur) { out += E(0) + (c.a ? E(c.a) : ''); cur = c.a } out += c.ch }
    return (/\x1b\[(?:\d+;)*7m[^\x1b]*$/.test(out) ? out : out.replace(/\s+$/, '')) + E(0)
  }).join('\n')
  return { W, H, put, raw, box, toString }
}

const PLAIN = Object.freeze({ fg: '', bold: false, lit: false })
const BASIC = { 30: 'black', 31: 'red', 32: 'green', 33: 'yellow', 34: 'blue', 35: 'purple', 36: 'cyan', 37: 'ink', 90: 'dim', 91: 'red', 92: 'green', 93: 'yellow', 94: 'blue', 95: 'purple', 96: 'cyan', 97: 'ink' }

/** An ANSI frame as rows of cells, `{ ch, fg, bold, lit }`: `fg` is a colour's name or '' for the ink. */
export function parseFrame(text) {
  return String(text).split('\n').map((line) => {
    const row = []
    let now = PLAIN
    line.split(/\x1b\[([0-9;]*)m/).forEach((part, i) => {
      if (i % 2 === 0) { for (const ch of cellsOf(part)) row.push({ ch, ...now }); return }
      const codes = part.split(';').map(Number)
      for (let n = 0; n < codes.length; n++) {
        const c = codes[n]
        if (c === 0) now = PLAIN
        else if (c === 1) now = { ...now, bold: true }
        else if (c === 7) now = { ...now, lit: true }
        else if (c === 38 && codes[n + 1] === 5) { const v = codes[n + 2]; now = { ...now, fg: v === 33 ? 'blue' : v >= 232 ? 'dim' : '' }; n += 2 }
        else if (c === 39) now = { ...now, fg: '' }
        else if (BASIC[c]) now = { ...now, fg: BASIC[c] }
      }
    })
    return row
  })
}
