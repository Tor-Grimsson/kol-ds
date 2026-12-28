/** A query being written: `{ text, at }`, `at` the cursor's place in the text. Every function answers with a new one. */
const place = ({ text, at }) => {
  const start = text.lastIndexOf('\n', at - 1) + 1
  const end = text.indexOf('\n', at)
  return { start, end: end < 0 ? text.length : end }
}
const before = (text, at) => at - ([...text.slice(Math.max(0, at - 2), at)].pop()?.length ?? 0)
const after = (text, at) => at + ([...text.slice(at, at + 2)][0]?.length ?? 0)

export const insert = ({ text, at }, more) => ({ text: text.slice(0, at) + more + text.slice(at), at: at + more.length })

/** The word the cursor stands at the end of. */
export const wordAt = ({ text, at }) => text.slice(0, at).match(/\w*$/)[0]

const MOVES = {
  left: ({ text, at }) => before(text, at),
  right: ({ text, at }) => after(text, at),
  home: (e) => place(e).start,
  end: (e) => place(e).end,
  up: (e) => {
    const { start } = place(e)
    if (!start) return 0
    const above = place({ text: e.text, at: start - 1 })
    return Math.min(above.start + e.at - start, above.end)
  },
  down: (e) => {
    const { start, end } = place(e)
    if (end === e.text.length) return end
    const below = place({ text: e.text, at: end + 1 })
    return Math.min(below.start + e.at - start, below.end)
  },
}
MOVES['ctrl+a'] = MOVES.home
MOVES['ctrl+e'] = MOVES.end

/** What a key does to the query, or null when it does nothing there. */
export function edit(e, key) {
  if (MOVES[key]) return { text: e.text, at: MOVES[key](e) }
  if (key === 'enter') return insert(e, '\n')
  if (key === 'backspace') { const at = before(e.text, e.at); return { text: e.text.slice(0, at) + e.text.slice(e.at), at } }
  if (key === 'delete') return { text: e.text.slice(0, e.at) + e.text.slice(after(e.text, e.at)), at: e.at }
  if (key === 'ctrl+u') { const { start } = place(e); return { text: e.text.slice(0, start) + e.text.slice(e.at), at: start } }
  return [...key].length === 1 ? insert(e, key) : null
}
