import { useEffect, useState } from 'react'
import { useTick } from './tick.js'
import { Board, Pad, bestOf, keepBest } from './board.jsx'
import { TW, cellsOf, newTetris, levelOf, speedOf, move, turn, landing, fall, hardDrop, hold, mini } from './logic/tetris.js'

export function TetrisApp({ onQuit }) {
  const [g, setG] = useState(() => newTetris())
  const [pause, setPause] = useState(false)
  const [best, setBest] = useState(() => bestOf('tetris'))
  useEffect(() => { if (g.over) { keepBest('tetris', g.score); setBest((b) => Math.max(b, g.score)) } }, [g.over, g.score])
  useTick(() => setG((s) => fall(s)), speedOf(levelOf(g.lines)), !g.over && !pause)
  const onKey = (e) => {
    if (e.key === 'ArrowLeft') setG((s) => move(s, -1))
    else if (e.key === 'ArrowRight') setG((s) => move(s, 1))
    else if (e.key === 'ArrowUp') setG(turn)
    else if (e.key === 'ArrowDown') setG((s) => fall(s))
    else if (e.key === ' ') {
      if (g.over) { setG(newTetris()); return }
      setG((s) => hardDrop(s))
    } else if (e.key === 'c') setG((s) => hold(s))
    else if (e.key === 'p') setPause((v) => !v)
    else return false
  }
  const rows = g.well.map((r) => r.map((c) => (c ? { ch: '██', piece: c } : { ch: ' .' })))
  if (!g.over) {
    const ghost = landing(g)
    cellsOf(ghost.t, ghost.r).forEach(([cx, cy]) => { const y = ghost.y + cy; if (y >= 0) rows[y][ghost.x + cx] = { ch: '[]', piece: g.p.t, ghost: true } })
    cellsOf(g.p.t, g.p.r).forEach(([cx, cy]) => { const y = g.p.y + cy; if (y >= 0) rows[y][g.p.x + cx] = { ch: '██', piece: g.p.t } })
  }
  const side = [['next'], ...mini(g.queue[0]).map((l) => [l, g.queue[0]]), [''], ['held'], ...mini(g.held).map((l) => [l, g.held]), [''], [`level ${levelOf(g.lines)}`], [`lines ${g.lines}`], [`score ${g.score}`], [`best ${Math.max(best, g.score)}`]]
  const cell = (c, k) => (c.piece ? <span key={k} data-piece={c.piece} data-ghost={c.ghost || undefined}>{c.ch}</span> : c.ch)
  const lines = [
    ...rows.map((r, i) => <span key={i}>|{r.map(cell)}|  {side[i]?.[1] ? <span data-piece={side[i][1]}>{side[i][0]}</span> : side[i]?.[0] ?? ''}{'\n'}</span>),
    `+${'-'.repeat(TW * 2)}+\n`,
    g.over ? 'full. space to go again' : pause ? 'paused' : '',
  ]
  return (
    <div data-app="tetris" className="grid gap-2">
      <Board onKey={onKey} onQuit={onQuit} label="Tetris">{lines}</Board>
      <Pad onKey={onKey} keys={[['ArrowLeft', '←'], ['ArrowUp', 'turn'], ['ArrowRight', '→'], ['ArrowDown', '↓'], [' ', 'drop'], ['c', 'hold']]} />
      <p className="kol-terminal-dim">← → move   ↑ turn   ↓ down   space drop   c hold   p pause   q leaves</p>
    </div>
  )
}

export const tetris = Object.assign(async (argv, io) => { await io.view(({ quit }) => <TetrisApp onQuit={quit} />); return 0 },
  { help: { line: 'Tetris: the seven pieces; ← → move, ↑ turn, space drops, c holds', usage: 'tetris' } })
