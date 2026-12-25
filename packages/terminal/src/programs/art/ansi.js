
export const PALETTE = [
  '#000000', '#aa0000', '#00aa00', '#aa5500', '#0000aa', '#aa00aa', '#00aaaa', '#aaaaaa',
  '#555555', '#ff5555', '#55ff55', '#ffff55', '#5555ff', '#ff55ff', '#55ffff', '#ffffff',
]

const hex = (n) => n.toString(16).padStart(2, '0')
const rgb = (r, g, b) => `#${hex(r)}${hex(g)}${hex(b)}`
const CUBE = [0, 95, 135, 175, 215, 255]

/** One of xterm's 256 colours as hex. */
export function xterm256(n) {
  if (n < 16) return PALETTE[n]
  if (n < 232) { const i = n - 16; return rgb(CUBE[Math.floor(i / 36)], CUBE[Math.floor(i / 6) % 6], CUBE[i % 6]) }
  const v = 8 + (n - 232) * 10
  return rgb(v, v, v)
}

const clamp = (v) => Math.max(0, Math.min(255, Number(v) || 0))

/**
 * `text` as lines, each a list of runs `{ text, fg, bg, bold }`; fg and bg are hex or null (null keeps the terminal's
 * own colour). Neighbouring runs with the same look are merged.
 */
export function parseAnsi(text) {
  const src = String(text).split('\x1a')[0].replace(/\r\n?/g, '\n')
  let fg = null, bg = null, bold = false
  const colour = (c, bright) => (!c ? null : c.hex ?? (bright && c.i < 8 ? PALETTE[c.i + 8] : xterm256(c.i)))
  const lines = [[]]
  const put = (s) => {
    if (!s) return
    const run = { text: s, fg: colour(fg, bold), bg: colour(bg, false), bold }
    const line = lines[lines.length - 1]
    const last = line[line.length - 1]
    if (last && last.fg === run.fg && last.bg === run.bg && last.bold === run.bold) last.text += s
    else line.push(run)
  }
  const sgr = (params) => {
    const p = params === '' ? [0] : params.split(';').map((x) => (x === '' ? 0 : Number(x)))
    for (let k = 0; k < p.length; k++) {
      const n = p[k]
      if (n === 0) { fg = null; bg = null; bold = false }
      else if (n === 1) bold = true
      else if (n === 22) bold = false
      else if (n >= 30 && n <= 37) fg = { i: n - 30 }
      else if (n >= 90 && n <= 97) fg = { i: n - 90 + 8 }
      else if (n >= 40 && n <= 47) bg = { i: n - 40 }
      else if (n >= 100 && n <= 107) bg = { i: n - 100 + 8 }
      else if (n === 39) fg = null
      else if (n === 49) bg = null
      else if (n === 38 || n === 48) {
        let c = null
        if (p[k + 1] === 5) { c = { hex: xterm256(clamp(p[k + 2])) }; k += 2 }
        else if (p[k + 1] === 2) { c = { hex: rgb(clamp(p[k + 2]), clamp(p[k + 3]), clamp(p[k + 4])) }; k += 4 }
        if (n === 38) fg = c
        else bg = c
      }
    }
  }
  // eslint-disable-next-line no-control-regex
  const re = /\x1b\[([0-9;?]*)([A-Za-z])|\x1b[^[]|\n/g
  let at = 0, m
  while ((m = re.exec(src))) {
    put(src.slice(at, m.index))
    at = re.lastIndex
    if (m[0] === '\n') lines.push([])
    else if (m[2] === 'm') sgr(m[1])
  }
  put(src.slice(at))
  if (lines.length > 1 && !lines[lines.length - 1].length) lines.pop()
  return lines
}

/** The lines cut to `cols` characters, runs kept. */
export function cropRuns(lines, cols) {
  return lines.map((line) => {
    const out = []
    let left = cols
    for (const run of line) {
      if (left <= 0) break
      const t = [...run.text].slice(0, left).join('')
      out.push(t.length === run.text.length ? run : { ...run, text: t })
      left -= [...t].length
    }
    return out
  })
}

/** The picture as plain text, for a pipe or a file. */
export const plainOf = (lines) => lines.map((l) => l.map((r) => r.text).join(''))
