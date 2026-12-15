const LETTERS = { ð: 'd', þ: 'th', æ: 'ae', ø: 'o', œ: 'oe', ß: 'ss', đ: 'd', ł: 'l' }

/** Lowercase, accents folded, the letters a mark does not make spelled out: `Café` and `cafe`, `Þórður` and `thordur` are one word. */
export const norm = (s) => String(s ?? '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[ðþæøœßđł]/g, (c) => LETTERS[c])

/** A plain English singular, enough for facet names: atoms → atom, categories → category, boxes → box. */
export const singular = (w) => {
  if (w.length <= 3) return w
  if (w.endsWith('ies')) return `${w.slice(0, -3)}y`
  if (/(s|x|z|ch|sh)es$/.test(w)) return w.slice(0, -2)
  if (w.endsWith('s') && !w.endsWith('ss')) return w.slice(0, -1)
  return w
}

/** Every occurrence of every term in `text`, as merged `[start, end]` ranges — for highlighting. The ranges are
 * indexes into `text` itself: folding changes a string's length (`…` folds to `...`, `é` to `e` and a mark), so the
 * text is folded a character at a time and each folded character remembers where it came from. */
export function highlightRanges(text = '', terms = []) {
  let hay = '', at = 0
  const from = [], to = []
  for (const ch of String(text ?? '')) {
    const n = norm(ch)
    hay += n
    for (let k = 0; k < n.length; k++) { from.push(at); to.push(at + ch.length) }
    at += ch.length
  }
  const ranges = []
  for (const t of terms) {
    const needle = norm(t)
    if (!needle) continue
    for (let i = hay.indexOf(needle); i !== -1; i = hay.indexOf(needle, i + needle.length)) ranges.push([from[i], to[i + needle.length - 1]])
  }
  ranges.sort((a, b) => a[0] - b[0])
  const merged = []
  for (const r of ranges) {
    const last = merged[merged.length - 1]
    if (last && r[0] <= last[1]) last[1] = Math.max(last[1], r[1])
    else merged.push([...r])
  }
  return merged
}
