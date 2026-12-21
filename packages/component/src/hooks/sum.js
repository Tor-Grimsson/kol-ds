const TOKEN = /\s*(\d*\.?\d+(?:e[+-]?\d+)?|[-+*/()])/iy

/**
 * readSum — the number a typed sum comes to: `+ - * /`, brackets and a leading minus, read by a small parser and
 * never `eval`. A unit after the sum (`px`, `%`, `°`) is ignored.
 *
 * @param {string} text  what was typed, such as `100*2`, `(4+4)*3` or `-12px`
 * @returns {number|null} the sum, or null when the text is no sum
 */
export function readSum(text) {
  const src = String(text ?? '').replace(/\s*(?:[a-z%°]+)?\s*$/i, '')
  const tokens = []
  TOKEN.lastIndex = 0
  while (TOKEN.lastIndex < src.length) {
    const at = TOKEN.lastIndex
    const m = TOKEN.exec(src)
    if (!m || m.index !== at) return null
    tokens.push(m[1])
  }
  let i = 0
  const factor = () => {
    const t = tokens[i++]
    if (t === '-') { const v = factor(); return v == null ? null : -v }
    if (t === '+') return factor()
    if (t === '(') { const v = expr(); return tokens[i++] === ')' ? v : null }
    return t != null && /\d/.test(t) ? parseFloat(t) : null
  }
  const term = () => {
    let v = factor()
    while (v != null && (tokens[i] === '*' || tokens[i] === '/')) {
      const op = tokens[i++], r = factor()
      v = r == null ? null : op === '*' ? v * r : v / r
    }
    return v
  }
  const expr = () => {
    let v = term()
    while (v != null && (tokens[i] === '+' || tokens[i] === '-')) {
      const op = tokens[i++], r = term()
      v = r == null ? null : op === '+' ? v + r : v - r
    }
    return v
  }
  if (!tokens.length) return null
  const v = expr()
  return i === tokens.length && Number.isFinite(v) ? v : null
}

/**
 * onSum — an Input's `onCommit` that hands over a number: what was typed is read as a sum, text that is none is dropped.
 *
 * @param {Function} [fn] `(number)`
 */
export const onSum = (fn) => (text) => { const n = readSum(text); if (n != null) fn?.(n) }
