import { useEffect, useState } from 'react'
import { useTick } from './tick.js'
import { Board, Pad, bestOf, keepBest } from './board.jsx'
import { DW, randomPiece, at, rot, fits, newDrop, levelOf, landing, settle, fall, mini } from './logic/drop.js'

export function DropApp({ onQuit }) {
  const [g, setG] = useState(newDrop)
  const [pause, setPause] = useState(false)
  const [best, setBest] = useState(() => bestOf('drop'))
  useEffect(() => { if (g.over) { keepBest('drop', g.score); setBest((b) => Math.max(b, g.score)) } }, [g.over, g.score])
  useTick(() => setG(fall), Math.max(80, 520 - (levelOf(g.lines) - 1) * 45), !g.over && !pause)
  const move = (dx, dy, turn = false) => setG((s) => {
    if (s.over) return s
    const p = { ...s.p, x: s.p.x + dx, y: s.p.y + dy, cells: turn ? rot(s.p.cells) : s.p.cells }
    if (turn && !fits(s.well, p)) for (const k of [-1, 1]) if (fits(s.well, { ...p, x: p.x + k })) return { ...s, p: { ...p, x: p.x + k } }
    return fits(s.well, p) ? { ...s, p } : s
  })
  const onKey = (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a') move(-1, 0)
    else if (e.key === 'ArrowRight' || e.key === 'd') move(1, 0)
    else if (e.key === 'ArrowUp' || e.key === 'w') move(0, 0, true)
    else if (e.key === 'ArrowDown' || e.key === 's') setG(fall)
    else if (e.key === ' ') {
      if (g.over) { setG(newDrop()); return }
      setG((s) => settle({ ...s, p: landing(s) }))
    } else if (e.key === 'c') {
      setG((s) => {
        if (s.over || s.swapped) return s
        const p = at(s.held ?? s.next)
        return { ...s, p, held: s.p.cells, next: s.held ? s.next : randomPiece(), swapped: true }
      })
    } else if (e.key === 'p') setPause((v) => !v)
    else return false
  }
  const rows = g.well.map((r) => r.map((c) => (c ? '##' : ' .')))
  if (!g.over) {
    const ghost = landing(g)
    ghost.cells.forEach(([cx, cy]) => { const y = ghost.y + cy; if (y >= 0) rows[y][ghost.x + cx] = '[]' })
    g.p.cells.forEach(([cx, cy]) => { const y = g.p.y + cy; if (y >= 0) rows[y][g.p.x + cx] = '<>' })
  }
  const side = ['next', ...mini(g.next), '', 'held', ...mini(g.held), '', `level ${levelOf(g.lines)}`, `lines ${g.lines}`, `score ${g.score}`, `best ${Math.max(best, g.score)}`]
  const text = [
    ...rows.map((r, i) => `|${r.join('')}|  ${side[i] ?? ''}`),
    `+${'-'.repeat(DW * 2)}+`,
    g.over ? 'full. space to go again' : pause ? 'paused' : '',
  ].join('\n')
  return (
    <div data-app="drop" className="grid gap-2">
      <Board text={text} onKey={onKey} onQuit={onQuit} label="Drop" />
      <Pad onKey={onKey} keys={[['ArrowLeft', '←'], ['ArrowUp', 'turn'], ['ArrowRight', '→'], ['ArrowDown', '↓'], [' ', 'drop'], ['c', 'hold']]} />
      <p className="kol-terminal-dim">← → move   ↑ turn   ↓ down   space drop   c hold   p pause   q leaves</p>
    </div>
  )
}

export const drop = Object.assign(async (argv, io) => { await io.view(({ quit }) => <DropApp onQuit={quit} />); return 0 },
  { help: { line: 'blocks fall, full rows clear. Arrows, space drops, c holds.', usage: 'drop' } })
