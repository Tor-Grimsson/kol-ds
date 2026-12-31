const ACROSS = { ArrowLeft: -1, ArrowRight: 1 }
const DOWN = { ArrowUp: -1, ArrowDown: 1 }

/**
 * The tile an arrow key goes to, in tiles that stand in rows of `columns` under one or more titles. Left and Right go
 * through them all in order, Up and Down keep the column, over a title too, and a shorter row gives its last tile. The
 * ends join, and a tile that is off is passed over.
 *
 * @param {boolean[][]} groups   for each group, whether each tile is off
 * @param {number}      columns
 * @param {number}      at       the tile that has the focus, counted through every group
 * @param {string}      key      the event's `key`
 * @returns {number|null}        null for any other key
 */
export function tileStep({ groups, columns, at, key }) {
  const off = groups.flat()
  if (ACROSS[key]) {
    for (let k = 1; k < off.length; k++) {
      const to = (at + ACROSS[key] * k + off.length) % off.length
      if (!off[to]) return to
    }
    return at
  }
  if (!DOWN[key]) return null
  const rows = []
  let start = 0
  for (const group of groups) {
    for (let i = 0; i < group.length; i += columns) rows.push([start + i, Math.min(columns, group.length - i)])
    start += group.length
  }
  const row = rows.findIndex(([first, length]) => at >= first && at < first + length)
  const column = at - rows[row][0]
  for (let k = 1; k < rows.length; k++) {
    const [first, length] = rows[(row + DOWN[key] * k + rows.length) % rows.length]
    const to = first + Math.min(column, length - 1)
    if (!off[to]) return to
  }
  return at
}
